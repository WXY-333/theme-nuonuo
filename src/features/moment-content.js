// SPDX-License-Identifier: GPL-3.0-only
export function momentMedia(content = {}) {
  const media = [],
    seen = new Set();
  const add = (type, url) => {
    if (typeof url !== 'string' || !url.trim()) return;
    url = url.trim();
    try {
      if (!/^https?:$/.test(new URL(url, window.location.href).protocol)) return;
    } catch {
      return;
    }
    if (seen.has(url)) return;
    seen.add(url);
    media.push({
      type,
      url,
    });
  };
  for (const item of content.medium || []) {
    const type = String(item.type || '').toUpperCase();
    if (['PHOTO', 'VIDEO', 'AUDIO'].includes(type)) add(type, item.url);
  }
  const markup = [content.html, content.raw].filter((value) => typeof value === 'string');
  for (const value of markup) {
    const doc = new DOMParser().parseFromString(value, 'text/html');
    for (const image of doc.querySelectorAll('img'))
      add('PHOTO', image.getAttribute('src') || image.getAttribute('data-src'));
    for (const match of value.matchAll(/!\[[^\]]*\]\(\s*(?:<([^>]+)>|([^\s)]+))(?:\s+[^)]*)?\)/g))
      add('PHOTO', match[1] || match[2]);
  }
  return media;
}
export function momentText(content = {}) {
  const source = content.html || content.raw || '';
  const doc = new DOMParser().parseFromString(source, 'text/html');
  doc.querySelectorAll('script,style,img,video,audio').forEach((node) => node.remove());
  doc.querySelectorAll('br').forEach((node) => node.replaceWith('\n'));
  doc.querySelectorAll('p,div,li,blockquote,h1,h2,h3').forEach((node) => node.append('\n'));
  return (doc.body.textContent || '')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}
