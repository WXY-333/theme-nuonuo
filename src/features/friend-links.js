// SPDX-License-Identifier: GPL-3.0-only
const clean = (value) => (typeof value === 'string' ? value.trim() : '');
const initials = 'ABCDEFGHJKLMNOPQRSTWXYZ';
const boundaries = Array.from('阿芭擦搭蛾发噶哈击喀垃妈拿噢趴期然撒塌挖昔压匝');
const pinyin = new Intl.Collator('zh-Hans-CN-u-co-pinyin');
const avatarCache = new Map();
export function friendInitial(name) {
  const first = Array.from(clean(name)).find((char) => /[\p{L}\p{N}]/u.test(char));
  if (!first) return '#';
  const latin = first.normalize('NFKD').replace(/\p{M}/gu, '').toUpperCase();
  if (/^[A-Z0-9]/.test(latin)) return latin[0];
  if (/\p{Script=Han}/u.test(first)) {
    for (let index = boundaries.length - 1; index >= 0; index--) {
      if (pinyin.compare(first, boundaries[index]) >= 0) return initials[index];
    }
    return 'A';
  }
  return '#';
}
export function friendFallbackAvatar(name) {
  const key = clean(name);
  if (avatarCache.has(key)) return avatarCache.get(key);
  const letter = friendInitial(key);
  let seed = 0;
  for (const char of key) seed = (Math.imul(seed, 31) + char.codePointAt(0)) >>> 0;
  const palette = [
    ['#fff0f6', '#be185d'],
    ['#eef2ff', '#6366f1'],
    ['#ecfdf5', '#0f766e'],
    ['#fff7ed', '#c2410c'],
    ['#f0f9ff', '#0369a1'],
  ][seed % 5];
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" rx="50" fill="${palette[0]}"/><text x="50" y="52" dominant-baseline="middle" text-anchor="middle" font-family="system-ui,sans-serif" font-size="58" font-weight="700" fill="${palette[1]}">${letter}</text></svg>`;
  const url = 'data:image/svg+xml,' + encodeURIComponent(svg);
  if (avatarCache.size >= 512) avatarCache.delete(avatarCache.keys().next().value);
  avatarCache.set(key, url);
  return url;
}
function originalAvatar(link) {
  const value = clean(link?.logo);
  if (!value) return '';
  try {
    const url = new URL(value, location.origin);
    if (!/^https?:$/.test(url.protocol) || url.username || url.password) return '';
    if (
      url.origin === location.origin &&
      url.pathname === '/themes/theme-nuonuo/assets/default-avatar.svg'
    )
      return '';
    return value;
  } catch {
    return '';
  }
}
function avatarError(event) {
  const image = event.currentTarget;
  const fallback = friendFallbackAvatar(image.dataset.friendAvatarName || '');
  if (image.getAttribute('src') === fallback) {
    image.hidden = true;
    return;
  }
  const card = image.closest('.links-cards-grid > article');
  const images = card ? card.querySelectorAll('img[data-friend-avatar]') : [image];
  for (const sibling of images) {
    sibling.hidden = false;
    if (sibling.getAttribute('src') !== fallback) sibling.src = fallback;
  }
}
export function friendAvatarProps(link, { decorative = false } = {}) {
  let source = originalAvatar(link);
  if (decorative && /\.gif(?:[?#]|$)/i.test(source)) source = '';
  return {
    src: source || friendFallbackAvatar(link?.name),
    alt: decorative ? '' : `${clean(link?.name)} 头像`,
    'aria-hidden': decorative ? true : undefined,
    'data-friend-avatar': '',
    'data-friend-avatar-name': clean(link?.name),
    loading: 'eager',
    decoding: 'async',
    fetchPriority: decorative ? 'low' : 'auto',
    onError: avatarError,
  };
}
export function friendVisitTarget(link, origin = globalThis.location?.origin) {
  try {
    const address = clean(link?.url);
    if (!address) return null;
    const url = new URL(address, origin);
    if (!/^https?:$/.test(url.protocol) || url.username || url.password) return null;
    return {
      href: url.href,
      name: clean(link?.name) || url.hostname,
      host: url.host,
    };
  } catch {
    return null;
  }
}
