import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import JSON5 from 'json5';
import { extractBootstrapObject } from '../src/runtime/navigation.js';
import { mapPagePosts } from '../src/runtime/posts.js';
const base = new URL(process.argv[2] || 'http://127.0.0.1:18091');
const manifest = JSON.parse(
  await fs.readFile('dist/theme-nuonuo/templates/assets/manifest.json', 'utf8'),
);
const expected = manifest['src/main.jsx'].file;
const paths = [
  '/',
  '/archives',
  '/archives/page/2',
  '/about',
  '/about?page=',
  '/about?page=2',
  '/about?page=bad',
  '/daybook',
  '/moments',
  '/categories',
  '/tags',
  '/login',
];
const results = [];
const checkedAssets = new Set();
for (const pathname of paths) {
  const response = await fetch(new URL(pathname, base), {
    redirect: 'manual',
    headers: { Accept: 'text/html' },
    signal: AbortSignal.timeout(12000),
  });
  if (pathname === '/login' && response.status >= 300 && response.status < 400) {
    results.push({ path: pathname, status: response.status, redirect: true });
    continue;
  }
  assert.equal(response.status, 200, `${pathname}: HTTP ${response.status}`);
  const html = await response.text();
  const script = [...html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/g)]
    .map((m) => m[1])
    .find((s) => s.includes('window.__SERENITY_HALO__'));
  let count = null;
  if (script) {
    const bootstrap = JSON5.parse(extractBootstrapObject(script));
    assert.ok(!Object.hasOwn(bootstrap, 'calendarPosts'));
    assert.ok(
      html.includes('/themes/theme-nuonuo/assets/' + expected),
      'Not the rebuilt application at ' + pathname,
    );
    count = mapPagePosts(bootstrap, []).length;
  }
  for (const match of html.matchAll(
    /\/themes\/theme-nuonuo\/assets\/([A-Za-z0-9_.-]+\.(?:js|css))/g,
  )) {
    const asset = '/themes/theme-nuonuo/assets/' + match[1];
    if (checkedAssets.has(asset)) continue;
    checkedAssets.add(asset);
    const resource = await fetch(new URL(asset, base), { signal: AbortSignal.timeout(10000) });
    assert.equal(resource.status, 200, `Missing built asset ${match[1]}`);
  }
  results.push({ path: pathname, status: response.status, currentPagePosts: count });
}
console.log(
  JSON.stringify(
    { environment: 'actual Halo HTTP responses', results, verifiedAssets: checkedAssets.size },
    null,
    2,
  ),
);
console.log(
  'PASS: real Halo routes, rebuilt entry/CSS delivery, missing/empty/invalid pagination values and absence of a full article snapshot.',
);
