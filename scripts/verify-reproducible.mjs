import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import assert from 'node:assert/strict';
const root = fileURLToPath(new URL('..', import.meta.url)),
  run = promisify(execFile);
const pkg = JSON.parse(await fs.readFile(path.join(root, 'package.json'), 'utf8'));
const archive = path.join(root, `theme-nuonuo-${pkg.version}.zip`);
const hashes = [];
for (let attempt = 1; attempt <= 2; attempt++) {
  console.log(`Independent build ${attempt}/2...`);
  const result = await run(process.execPath, [path.join(root, 'scripts/build-theme.mjs')], {
    cwd: root,
    maxBuffer: 10 * 1024 * 1024,
    windowsHide: true,
  });
  if (result.stderr.trim()) process.stderr.write(result.stderr);
  hashes.push(
    createHash('sha256')
      .update(await fs.readFile(archive))
      .digest('hex'),
  );
}
assert.equal(hashes[0], hashes[1], 'Repeated builds produced different archives');
await run(process.execPath, [path.join(root, 'scripts/verify-release.mjs')], {
  cwd: root,
  windowsHide: true,
});
console.log(`PASS: two fresh builds produce the identical installation ZIP: ${hashes[0]}`);
