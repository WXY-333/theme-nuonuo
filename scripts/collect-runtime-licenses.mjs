import fs from 'node:fs/promises';
import path from 'node:path';
export async function collectRuntimeLicenses(root, output) {
  const lock = JSON.parse(await fs.readFile(path.join(root, 'package-lock.json'), 'utf8'));
  const inventory = [];
  for (const [location, entry] of Object.entries(lock.packages)) {
    if (!location.startsWith('node_modules/') || entry.dev === true) continue;
    const folder = path.join(root, location);
    let pkg;
    try {
      pkg = JSON.parse(await fs.readFile(path.join(folder, 'package.json'), 'utf8'));
    } catch {
      continue;
    }
    const id = pkg.name.replaceAll('/', '__').replaceAll('@', '');
    const destination = path.join(output, id);
    const licenseFiles = [];
    for (const name of (await fs.readdir(folder)).sort()) {
      if (!/^(license|copying|copyright|notice|ofl)/i.test(name)) continue;
      const file = path.join(folder, name);
      if (!(await fs.stat(file)).isFile()) continue;
      await fs.mkdir(destination, { recursive: true });
      await fs.copyFile(file, path.join(destination, name));
      licenseFiles.push(`licenses/dependencies/${id}/${name}`);
    }
    if (!licenseFiles.length)
      throw new Error(`No license text found for runtime dependency ${pkg.name}`);
    inventory.push({
      name: pkg.name,
      version: pkg.version,
      license: pkg.license,
      files: licenseFiles,
    });
  }
  inventory.sort((a, b) => (a.name < b.name ? -1 : 1));
  await fs.mkdir(output, { recursive: true });
  await fs.writeFile(
    path.join(output, 'inventory.json'),
    JSON.stringify(inventory, null, 2) + '\n',
  );
  return inventory;
}
