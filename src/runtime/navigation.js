// SPDX-License-Identifier: GPL-3.0-only
import JSON5 from 'json5';
import { withContentLanguage } from './site.js';
import { rememberCommentAssets } from '../features/post-comments.js';
export function extractBootstrapObject(n) {
  const r = n.indexOf('window.__SERENITY_HALO__');
  if (r < 0) return '';
  const u = n.indexOf('{', r);
  if (u < 0) return '';
  let c = 0;
  let d = '';
  let f = !1;
  for (let x = u; x < n.length; x += 1) {
    const g = n[x];
    if (d) {
      f ? (f = !1) : g === '\\' ? (f = !0) : g === d && (d = '');
      continue;
    }
    if (g === '"' || g === "'") {
      d = g;
      continue;
    }
    g === '{' && (c += 1);
    if (g === '}' && ((c -= 1), c === 0)) return n.slice(u, x + 1);
  }
  return '';
}
export async function fetchHaloPage(n, r) {
  const target = new URL(n, window.location.origin);
  if (target.origin !== window.location.origin)
    throw new Error('Only same-origin navigation is supported.');
  const u = new URL(withContentLanguage(target.href), window.location.origin);
  const c = await fetch(u, {
    credentials: 'same-origin',
    headers: {
      'X-Requested-With': 'Serenity-Lumen',
    },
    signal: r,
  });
  const d = await c.text();
  const f = new DOMParser().parseFromString(d, 'text/html');
  const x = Array.from(f.scripts).find((b) => b.textContent?.includes('window.__SERENITY_HALO__'));
  const g = extractBootstrapObject(x?.textContent ?? '');
  if (!g) throw new Error(`Halo page data was not found (${c.status}).`);
  const url = new URL(c.url || u.toString());
  // The read request keeps its language context; ordinary links and browser history stay clean.
  // Preserve explicitly supplied languages and any different language selected by a redirect.
  if (
    !target.searchParams.has('language') &&
    url.origin === target.origin &&
    url.searchParams.get('language') === u.searchParams.get('language')
  ) {
    url.searchParams.delete('language');
  }
  if (!url.hash) url.hash = target.hash;
  return {
    bootstrap: JSON5.parse(g),
    document: f,
    title: f.title,
    url,
  };
}
export function mountPageCommentSources(n) {
  rememberCommentAssets(n);
  ['halo-guestbook-comment-source', 'halo-post-comment-source'].forEach((r) => {
    const u = n.getElementById(r);
    u &&
      (document.getElementById(r)?.remove(), document.body.appendChild(document.importNode(u, !0)));
  });
}
