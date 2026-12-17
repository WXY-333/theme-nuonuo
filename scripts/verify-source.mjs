import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { walkFiles } from './source-files.mjs';
const root = fileURLToPath(new URL('..', import.meta.url));
const pkg = JSON.parse(await fs.readFile(path.join(root, 'package.json'), 'utf8'));
const lock = JSON.parse(await fs.readFile(path.join(root, 'package-lock.json'), 'utf8'));
assert.equal(lock.version, pkg.version);
assert.equal(lock.packages[''].version, pkg.version);
const theme = await fs.readFile(path.join(root, 'theme.yaml'), 'utf8');
assert.equal(theme.match(/^  version: (.+)$/m)?.[1].trim(), pkg.version);
assert.equal(pkg.license, 'GPL-3.0-only');
assert.deepEqual(lock.packages[''].dependencies, pkg.dependencies);
assert.deepEqual(lock.packages[''].devDependencies, pkg.devDependencies);
for (const value of Object.values({ ...pkg.dependencies, ...pkg.devDependencies }))
  assert.match(value, /^\d+\.\d+\.\d+$/);
for (const file of await walkFiles(path.join(root, 'src'))) {
  if (!/\.(js|jsx|css)$/.test(file)) continue;
  const text = await fs.readFile(file, 'utf8');
  assert.ok(
    !text.includes('__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE'),
    `Bundled React internals found in ${file}`,
  );
  assert.ok(!text.includes('images.unsplash.com'), `Unexpected default remote image in ${file}`);
  if (/\.(js|jsx)$/.test(file))
    for (const match of text.matchAll(/(?:from\s+|import\s*)(['"])(\.\.?\/[^'"]+)\1/g)) {
      assert.ok(!match[2].includes('?v='), `Legacy asset cache query in source: ${file}`);
      await fs.access(path.resolve(path.dirname(file), match[2]));
    }
}
const app = await fs.readFile(path.join(root, 'templates/modules/app.html'), 'utf8');
assert.ok(app.includes('not #lists.isEmpty(param.page)'));
assert.ok(!app.includes('postFinder.listAll('));
assert.ok(app.includes('/assets/main.js'));
assert.ok(
  !(await fs.stat(path.join(root, 'templates/assets')).catch(() => null)),
  'Runtime assets belong in dist, not the source templates.',
);
const themeApp = await fs.readFile(path.join(root, 'src/app/ThemeApp.jsx'), 'utf8');
for (const name of [
  'ThemeApp',
  'HomePage',
  'ArticlesPage',
  'ArticleDialog',
  'AboutPage',
  'LifePage',
  'ProjectsPage',
  'PageTransition',
])
  assert.ok(themeApp.includes(`function ${name}(`), `Missing editable component ${name}`);
for (const file of [
  'LICENSE',
  'THIRD_PARTY_NOTICES.md',
  'licenses/react-LICENSE.txt',
  'licenses/motion-LICENSE.txt',
  'licenses/lucide-LICENSE.txt',
  'licenses/tailwind-LICENSE.txt',
  'licenses/fontawesome-LICENSE.txt',
  'licenses/json5-LICENSE.txt',
])
  await fs.access(path.join(root, file));
console.log(
  'PASS: editable component sources, declared and locked dependencies, source imports, license files, local defaults and retained Halo parameter guards.',
);
