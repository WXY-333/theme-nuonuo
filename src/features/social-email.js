// SPDX-License-Identifier: GPL-3.0-only
export function emailSocialLink(value) {
  const email = typeof value === 'string' ? value.trim() : '';
  if (!/^[^\s@<>?&#]+@[^\s@<>?&#]+\.[^\s@<>?&#]+$/.test(email)) return [];
  return [
    {
      label: '邮箱',
      url: `mailto:${encodeURIComponent(email).replace(/%40/g, '@')}`,
      iconClass: 'fa-solid fa-envelope',
    },
  ];
}
export function svgIconUrl(value) {
  if (typeof value !== 'string' || value.length > 100000 || !value.trim().startsWith('<svg'))
    return '';
  try {
    const doc = new DOMParser().parseFromString(value, 'image/svg+xml');
    const root = doc.documentElement;
    if (root.localName !== 'svg' || doc.querySelector('parsererror')) return '';
    const tags = new Set([
      'svg',
      'g',
      'path',
      'circle',
      'ellipse',
      'rect',
      'line',
      'polyline',
      'polygon',
      'defs',
      'linearGradient',
      'radialGradient',
      'stop',
      'clipPath',
      'mask',
      'title',
      'desc',
    ]);
    const attrs = new Set([
      'viewBox',
      'width',
      'height',
      'x',
      'y',
      'x1',
      'x2',
      'y1',
      'y2',
      'cx',
      'cy',
      'r',
      'rx',
      'ry',
      'd',
      'points',
      'fill',
      'fill-rule',
      'fill-opacity',
      'stroke',
      'stroke-width',
      'stroke-linecap',
      'stroke-linejoin',
      'stroke-opacity',
      'stroke-dasharray',
      'opacity',
      'transform',
      'id',
      'offset',
      'stop-color',
      'stop-opacity',
      'gradientUnits',
      'gradientTransform',
      'clip-path',
      'mask',
    ]);
    for (const el of [root, ...root.querySelectorAll('*')]) {
      if (!tags.has(el.localName)) {
        el.remove();
        continue;
      }
      for (const attr of [...el.attributes]) {
        if (
          !attrs.has(attr.name) ||
          (/url\s*\(/i.test(attr.value) && !/^url\(#[\w-]+\)$/.test(attr.value))
        )
          el.removeAttribute(attr.name);
      }
    }
    root.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
    return 'data:image/svg+xml,' + encodeURIComponent(new XMLSerializer().serializeToString(root));
  } catch {
    return '';
  }
}
function iconFor(link, fallback) {
  const image = typeof link.iconImage === 'string' ? link.iconImage.trim() : '';
  if (image) {
    try {
      const url = new URL(image, location.origin);
      if (/^https?:$/.test(url.protocol) && !url.username && !url.password)
        return 'image:' + url.href;
    } catch {}
  }
  const svg = svgIconUrl(link.iconSvg);
  return svg ? 'image:' + svg : link.iconClass?.trim() || fallback;
}
export function socialLinksFor(items) {
  const icons = {
    GitHub: 'fa-brands fa-github',
    QQ: 'fa-brands fa-qq',
    微信: 'fa-brands fa-weixin',
    微博: 'fa-brands fa-weibo',
    RSS: 'fa-solid fa-rss',
    Bilibili: 'fa-brands fa-bilibili',
    哔哩哔哩: 'fa-brands fa-bilibili',
    Telegram: 'fa-brands fa-telegram',
    Discord: 'fa-brands fa-discord',
    Zhihu: 'fa-brands fa-zhihu',
    知乎: 'fa-brands fa-zhihu',
    X: 'fa-brands fa-x-twitter',
    Twitter: 'fa-brands fa-x-twitter',
  };
  return (Array.isArray(items) ? items : []).flatMap((item) => {
    const link = item?.realNode ?? item;
    if (!link) return [];
    const address = typeof link.url === 'string' ? link.url.trim() : '';
    if (!address) return [];
    const label = (link.label === 'custom' ? link.customLabel : link.label)?.trim() || '';
    if (link.label === 'custom' && !label) return [];
    const email = emailSocialLink(address.replace(/^mailto:/i, ''));
    if (email.length)
      return [
        {
          ...email[0],
          label: label || '邮箱',
          iconClass: iconFor(link, email[0].iconClass),
        },
      ];
    try {
      const url = new URL(address);
      if (!/^https?:$/.test(url.protocol) || !label || link.label === '邮箱') return [];
      return [
        {
          label,
          url: address,
          iconClass: iconFor(link, icons[link.builtinIcon] || icons[label] || ''),
        },
      ];
    } catch {
      return [];
    }
  });
}
