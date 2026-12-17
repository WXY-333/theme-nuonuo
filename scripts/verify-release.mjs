import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { unzipSync } from 'fflate';
import { sourceFingerprint } from './source-files.mjs';
const root = fileURLToPath(new URL('..', import.meta.url));
const pkg = JSON.parse(await fs.readFile(path.join(root, 'package.json'), 'utf8'));
const bytes = await fs.readFile(path.join(root, `theme-nuonuo-${pkg.version}.zip`));
const zip = unzipSync(bytes);
const info = JSON.parse(Buffer.from(zip['BUILD_INFO.json']).toString('utf8'));
assert.equal(info.sourceSha256, await sourceFingerprint(root));
for (const [alias, target] of Object.entries(info.compatibilityEntries || {})) {
  assert.ok(zip['templates/assets/' + alias], `Missing cached-template entry ${alias}`);
  assert.ok(zip['templates/assets/' + target], `Missing current entry ${target}`);
  if (alias.endsWith('.js') && alias !== target)
    assert.equal(
      Buffer.from(zip['templates/assets/' + alias]).toString('utf8'),
      `import './${target}';\n`,
    );
}
for (const item of info.files) {
  assert.ok(zip[item.path], `Missing ${item.path}`);
  assert.equal(
    createHash('sha256').update(zip[item.path]).digest('hex'),
    item.sha256,
    `Changed ${item.path}`,
  );
}
for (const [name, content] of Object.entries(zip)) {
  assert.ok(
    !name.startsWith('src/') && !name.startsWith('node_modules/') && !name.includes('.migration/'),
  );
  if (!name.endsWith('.html')) continue;
  const html = Buffer.from(content).toString('utf8');
  for (const match of html.matchAll(
    /\/themes\/theme-nuonuo\/assets\/([A-Za-z0-9_.-]+\.(?:js|css|webp|svg))/g,
  ))
    assert.ok(zip['templates/assets/' + match[1]], `Missing template asset ${match[1]}`);
}
assert.ok(
  !Object.keys(zip).some(
    (name) => name.includes('index-fa7b38c4') || name.includes('index-06ca81a8'),
  ),
);
console.log(
  'PASS: release source fingerprint, all packaged file hashes, runtime template assets and exclusion of development dependencies.',
);
console.log(`ZIP SHA-256: ${createHash('sha256').update(bytes).digest('hex')}`);
