import { collectRuntimeLicenses } from './collect-runtime-licenses.mjs';
import { sourceFingerprint } from './source-files.mjs';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import { build } from 'vite';
import { zipSync } from 'fflate';
const projectRoot = fileURLToPath(new URL('..', import.meta.url));
const distribution = path.join(projectRoot, 'dist/theme-nuonuo');
const assets = path.join(distribution, 'templates/assets');
const prefix = '/themes/theme-nuonuo/assets/';
const packageJson = JSON.parse(await fs.readFile(path.join(projectRoot, 'package.json'), 'utf8'));
async function walk(directory) {
  const entries = await fs.readdir(directory, { withFileTypes: true });
  const files = [];
  for (const entry of entries.sort((a, b) => (a.name < b.name ? -1 : 1))) {
    const file = path.join(directory, entry.name);
    if (entry.isDirectory()) files.push(...(await walk(file)));
    else if (entry.isFile()) files.push(file);
  }
  return files;
}
async function copyDirectory(source, target) {
  await fs.mkdir(target, { recursive: true });
  for (const file of await walk(source)) {
    const relative = path.relative(source, file);
    if (source === path.join(projectRoot, 'templates') && relative.split(path.sep)[0] === 'assets')
      continue;
    const destination = path.join(target, relative);
    await fs.mkdir(path.dirname(destination), { recursive: true });
    await fs.copyFile(file, destination);
  }
}
const safeDist = path.join(projectRoot, 'dist') + path.sep;
if (!distribution.startsWith(safeDist)) throw new Error('Unexpected build output directory');
await fs.rm(distribution, { recursive: true, force: true });
await fs.mkdir(distribution, { recursive: true });
for (const name of [
  'theme.yaml',
  'settings.yaml',
  'README.md',
  'LICENSE',
  'THIRD_PARTY_NOTICES.md',
])
  await fs.copyFile(path.join(projectRoot, name), path.join(distribution, name));
await copyDirectory(path.join(projectRoot, 'licenses'), path.join(distribution, 'licenses'));
await collectRuntimeLicenses(projectRoot, path.join(distribution, 'licenses/dependencies'));
await copyDirectory(path.join(projectRoot, 'docs'), path.join(distribution, 'docs'));
await copyDirectory(path.join(projectRoot, 'templates'), path.join(distribution, 'templates'));
await build({ configFile: path.join(projectRoot, 'vite.config.js') });
await copyDirectory(path.join(projectRoot, 'src/assets'), assets);
const manifest = JSON.parse(await fs.readFile(path.join(assets, 'manifest.json'), 'utf8'));
const mappings = new Map();
const main = manifest['src/main.jsx'];
if (!main?.file || main.css?.length !== 1)
  throw new Error('Expected one application entry and stylesheet');
mappings.set('main.js', main.file);
mappings.set('theme.css', main.css[0]);
for (const [source, entry] of Object.entries(manifest)) {
  if (!entry.isEntry) continue;
  if (source.startsWith('src/features/')) mappings.set(path.basename(source), entry.file);
  if (source.startsWith('src/styles/')) mappings.set(path.basename(source), entry.file);
}
// A cached Halo template can outlive an in-place theme update. Keep the
// entry URLs observed in the previous 1.0.1 template working after replacement.
const compatibilityEntries = {
  'main-DnN_t4n6.js': main.file,
  'main-B2C3uQhA.css': main.css[0],
  'main-DnleaGo8.js': main.file,
  'main-DCKMpztn.css': main.css[0],
  'main-B7_yTL-H.js': main.file,
  'main-CejkzfDZ.css': main.css[0],
};
for (const [alias, target] of Object.entries(compatibilityEntries)) {
  if (alias === target) continue;
  if (alias.endsWith('.js'))
    await fs.writeFile(path.join(assets, alias), `import './${target}';\n`);
  else await fs.copyFile(path.join(assets, target), path.join(assets, alias));
}
for (const file of await walk(path.join(distribution, 'templates'))) {
  if (!file.endsWith('.html')) continue;
  let html = await fs.readFile(file, 'utf8');
  html = html.replace(
    /\/themes\/theme-nuonuo\/assets\/([A-Za-z0-9_.-]+\.(?:js|css))/g,
    (whole, name) => {
      const mapped = mappings.get(name);
      if (!mapped)
        throw new Error(`No built entry for ${name} in ${path.relative(distribution, file)}`);
      return prefix + mapped;
    },
  );
  await fs.writeFile(file, html, 'utf8');
}
const sourceSha256 = await sourceFingerprint(projectRoot);
const outputFiles = [];
for (const file of await walk(distribution))
  outputFiles.push({
    path: path.relative(distribution, file).split(path.sep).join('/'),
    sha256: createHash('sha256')
      .update(await fs.readFile(file))
      .digest('hex'),
  });
await fs.writeFile(
  path.join(distribution, 'BUILD_INFO.json'),
  JSON.stringify(
    {
      theme: packageJson.name,
      version: packageJson.version,
      sourceSha256,
      node: process.versions.node,
      packageManager: packageJson.packageManager,
      dependencies: packageJson.dependencies,
      entries: Object.fromEntries(mappings),
      compatibilityEntries,
      files: outputFiles,
    },
    null,
    2,
  ) + '\n',
);
const entries = {};
for (const file of await walk(distribution))
  entries[path.relative(distribution, file).split(path.sep).join('/')] = [
    new Uint8Array(await fs.readFile(file)),
    { mtime: new Date(1980, 0, 1, 0, 0, 0) },
  ];
const archive = zipSync(entries, { level: 9 });
const archiveName = `theme-nuonuo-${packageJson.version}.zip`;
await fs.writeFile(path.join(projectRoot, archiveName), archive);
console.log(`Built ${archiveName}: ${archive.length} bytes`);
console.log(`Source SHA-256: ${sourceSha256}`);
