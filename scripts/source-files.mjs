import fs from 'node:fs/promises';
import path from 'node:path';
import { createHash } from 'node:crypto';
export async function walkFiles(directory) {
  const entries = await fs.readdir(directory, { withFileTypes: true });
  const files = [];
  for (const entry of entries.sort((a, b) => (a.name < b.name ? -1 : 1))) {
    const file = path.join(directory, entry.name);
    if (entry.isDirectory()) files.push(...(await walkFiles(file)));
    else if (entry.isFile()) files.push(file);
  }
  return files;
}
export async function sourceFingerprint(root) {
  const files = [];
  for (const name of ['src', 'scripts', 'templates', 'licenses', 'tests', 'docs'])
    files.push(...(await walkFiles(path.join(root, name))));
  for (const name of [
    'package.json',
    'package-lock.json',
    'vite.config.js',
    'index.html',
    'theme.yaml',
    'settings.yaml',
    'README.md',
    'LICENSE',
    'THIRD_PARTY_NOTICES.md',
    '.prettierrc.json',
    '.gitignore',
    '.nvmrc',
    '.gitattributes',
  ])
    files.push(path.join(root, name));
  const normalized = (file) => path.relative(root, file).split(path.sep).join('/');
  files.sort((a, b) => (normalized(a) < normalized(b) ? -1 : 1));
  const hash = createHash('sha256');
  for (const file of files) {
    const relative = normalized(file);
    if (relative.startsWith('templates/assets/')) continue;
    hash.update(relative + '\0');
    hash.update(await fs.readFile(file));
    hash.update('\0');
  }
  return hash.digest('hex');
}
