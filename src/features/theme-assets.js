// SPDX-License-Identifier: GPL-3.0-only
const aliases = {
  'theme-logo.png': 'theme-logo.webp',
  'default-wallpaper.png': 'default-wallpaper.webp',
  'cat-loading.gif': 'cat-loading.webp',
  'card_thumb_astrahub_1784731991120-DyOpxOuR.jpg': 'card_thumb_astrahub.webp',
};
const builtins = new Set([...Object.keys(aliases), ...Object.values(aliases)]);
export function themeAssetUrl(value) {
  if (typeof value !== 'string' || !value.trim()) return '';
  const original = value.trim();
  try {
    const origin = globalThis.location?.origin;
    if (!origin) return original;
    const url = new URL(original, origin);
    if (url.origin !== origin) return original;
    const prefix = '/themes/theme-nuonuo/assets/';
    const name = url.pathname.startsWith(prefix) ? url.pathname.slice(prefix.length) : '';
    if (!builtins.has(name)) return original;
    url.pathname = prefix + (aliases[name] || name);
    url.searchParams.delete('v');
    return original.startsWith('/') && !original.startsWith('//')
      ? url.pathname + url.search + url.hash
      : url.href;
  } catch {
    return original;
  }
}
