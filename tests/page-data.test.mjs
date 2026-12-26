import { Window } from 'happy-dom';
const testWindow = new Window();
globalThis.DOMParser = testWindow.DOMParser;
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const source = readFileSync(
  new URL('../src/features/post-data.js', import.meta.url),
  'utf8',
).replace('../runtime/site.js', new URL('../src/runtime/site.js', import.meta.url).href);
let sequence = 0;
const fresh = () =>
  import(
    'data:text/javascript;base64,' +
      Buffer.from(source + `\n// test ${++sequence}`).toString('base64')
  );
const response = (data) => ({
  ok: true,
  status: 200,
  headers: new Headers({ 'content-type': 'application/json' }),
  json: async () => data,
});
const page = (number = 1, size = 12, total = 1002) => ({
  page: number,
  size,
  total,
  items: Array.from(
    { length: Math.min(size, Math.max(0, total - (number - 1) * size)) },
    (_, index) => ({
      metadata: { name: `post-${(number - 1) * size + index}` },
      spec: { title: `Post ${index}` },
      content: { content: 'should not be cached' },
    }),
  ),
});

test('post requests have hard bounds, stable sorting and a month/category filter', async () => {
  const { postQuery } = await fresh();
  const url = new URL(
    postQuery({ page: -4, size: 100000, categoryName: 'category-a', year: 2026, month: 2 }),
    'https://example.test',
  );
  assert.equal(url.searchParams.get('page'), '1');
  assert.equal(url.searchParams.get('size'), '100');
  assert.match(url.searchParams.get('fieldSelector'), /status.hideFromList!=true/);
  assert.match(url.searchParams.get('fieldSelector'), /spec.categories=category-a/);
  assert.equal(
    url.searchParams.get('labelSelector'),
    'content.halo.run/archive-year=2026,content.halo.run/archive-month=02',
  );
  assert.deepEqual(url.searchParams.getAll('sort'), [
    'spec.pinned,desc',
    'spec.pinnedPriority,desc',
    'spec.publishTime,desc',
    'metadata.name,asc',
  ]);
});

test('translated post pages and pending requests never share a cache entry across languages', async () => {
  const { fetchPostPage } = await fresh();
  const calls = [];
  globalThis.fetch = async (input) => {
    const language = new URL(input, 'https://example.test').searchParams.get('language');
    calls.push(language);
    return response({
      ...page(),
      items: [{ metadata: { name: 'same-post' }, spec: { title: language } }],
    });
  };
  const [english, chinese] = await Promise.all([
    fetchPostPage({ language: 'en' }),
    fetchPostPage({ language: 'zh-CN' }),
  ]);
  assert.equal(english.items[0].spec.title, 'en');
  assert.equal(chinese.items[0].spec.title, 'zh-CN');
  assert.equal((await fetchPostPage({ language: 'en' })).items[0].spec.title, 'en');
  assert.deepEqual(calls, ['en', 'zh-CN']);
});

test('post navigation includes the selected language and encodes the complete resource name', async () => {
  const { postNavigationQuery } = await fresh();
  const url = new URL(postNavigationQuery('post/a?#', 'en'), 'https://example.test');
  assert.equal(url.pathname, '/apis/api.content.halo.run/v1alpha1/posts/post%2Fa%3F%23/navigation');
  assert.equal(url.searchParams.get('language'), 'en');
});

test('1002 articles remain reachable across pages without retaining article bodies', async () => {
  const { fetchPostPage } = await fresh();
  const calls = [];
  globalThis.fetch = async (input) => {
    const url = new URL(input, 'https://example.test');
    calls.push(url);
    return response(
      page(Number(url.searchParams.get('page')), Number(url.searchParams.get('size'))),
    );
  };
  const first = await fetchPostPage({ page: 1, size: 12 }),
    last = await fetchPostPage({ page: 84, size: 12 });
  assert.equal(first.totalPages, 84);
  assert.equal(first.items.length, 12);
  assert.equal(last.items.length, 6);
  assert.equal(last.items.at(-1).metadata.name, 'post-1001');
  assert.equal(last.hasNext, false);
  assert.ok(first.items.every((post) => !('content' in post)));
  assert.equal(calls.length, 2);
});

test('concurrent identical requests share one fetch; completed pages are cached', async () => {
  const { fetchPostPage } = await fresh();
  let finish,
    calls = 0;
  globalThis.fetch = () => {
    calls++;
    return new Promise((resolve) => {
      finish = resolve;
    });
  };
  const first = fetchPostPage(),
    second = fetchPostPage();
  assert.equal(calls, 1);
  finish(response(page()));
  assert.deepEqual(await first, await second);
  await fetchPostPage();
  assert.equal(calls, 1);
});

test('aborting one consumer leaves another consumer of the shared request intact', async () => {
  const { fetchPostPage } = await fresh();
  let finish;
  globalThis.fetch = () =>
    new Promise((resolve) => {
      finish = resolve;
    });
  const controller = new AbortController();
  const first = fetchPostPage({}, { signal: controller.signal });
  const second = fetchPostPage();
  const rejected = assert.rejects(first, { name: 'AbortError' });
  controller.abort();
  await rejected;
  finish(response(page()));
  assert.equal((await second).items.length, 12);
});

test('an already aborted consumer makes no network request', async () => {
  const { fetchPostPage } = await fresh();
  const controller = new AbortController();
  controller.abort();
  globalThis.fetch = () => {
    throw new Error('Unexpected request');
  };
  await assert.rejects(fetchPostPage({}, { signal: controller.signal }), { name: 'AbortError' });
});

test('failed and non-JSON responses are not cached, so retry can succeed', async () => {
  const { fetchPostPage } = await fresh();
  let calls = 0;
  globalThis.fetch = async () =>
    ++calls === 1
      ? { ok: true, status: 200, headers: new Headers({ 'content-type': 'text/html' }) }
      : response(page());
  await assert.rejects(fetchPostPage());
  assert.equal((await fetchPostPage()).total, 1002);
  assert.equal(calls, 2);
});

test('page cache expires after one minute and has a fixed entry limit', async () => {
  const { fetchPostPage } = await fresh();
  let calls = 0,
    now = 100000;
  const previous = Date.now;
  Date.now = () => now;
  globalThis.fetch = async (input) => {
    calls++;
    return response(page(Number(new URL(input, 'https://example.test').searchParams.get('page'))));
  };
  try {
    await fetchPostPage();
    await fetchPostPage();
    assert.equal(calls, 1);
    now += 60001;
    await fetchPostPage();
    assert.equal(calls, 2);
    for (let number = 2; number <= 25; number++) await fetchPostPage({ page: number });
    await fetchPostPage();
    assert.equal(calls, 27);
  } finally {
    Date.now = previous;
  }
});

const { normalizeCollections } = await import('../src/runtime/collections.js');
const { mapPagePosts } = await import('../src/runtime/posts.js');
test('normalizing another page replaces scoped plugin data and clears the previous page', () => {
  const gallery = normalizeCollections({
    photoPage: {
      items: [{ metadata: { name: 'one' }, spec: { url: '/one.webp', groupName: 'a' } }],
    },
  });
  assert.equal(gallery.photos.length, 1);
  const moments = normalizeCollections({
    moments: {
      total: 1,
      items: [
        {
          metadata: { name: 'moment' },
          spec: { releaseTime: '2026-12-15', content: { html: 'A moment' } },
        },
      ],
    },
  });
  assert.equal(moments.photos.length, 0);
  assert.equal(moments.moments.length, 1);
  assert.equal(moments.categories.length, 0);
});
test('archive pages flatten only their current posts and a detail keeps its primary article', () => {
  const archive = {
    route: 'archive',
    listing: { items: [{ year: '2026', months: [{ posts: [{ metadata: { name: 'wanted' } }] }] }] },
    posts: [{ metadata: { name: 'unrelated' } }],
  };
  assert.equal(mapPagePosts(archive, [])[0].id, 'wanted');
  assert.equal(
    mapPagePosts({ route: 'post', posts: [], primary: { metadata: { name: 'current' } } }, [])[0]
      .id,
    'current',
  );
});
