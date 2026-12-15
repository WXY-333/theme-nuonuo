import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const source = fs.readFileSync(
  new URL('../src/features/article-overlay.js', import.meta.url),
  'utf8',
);
const { captureArticleOrigin, restoreArticleOrigin, articleFromBootstrap } = await import(
  'data:text/javascript;base64,' + Buffer.from(source).toString('base64')
);

test('article origin retains the first list page and its scroll position while opening related posts', () => {
  const route = { page: 'home' },
    container = { scrollTop: 1320, scrollLeft: 4 };
  const origin = captureArticleOrigin(null, {
    href: '/',
    route,
    title: 'Home',
    container,
    focused: null,
  });
  container.scrollTop = 99;
  const next = captureArticleOrigin(origin, {
    href: '/archives/post-a',
    route: { page: 'post' },
    title: 'Article',
    container,
  });
  assert.equal(next, origin);
  assert.equal(next.href, '/');
  assert.equal(next.scrollTop, 1320);
  assert.equal(next.route, route);
});

test('closing an article restores the same scroll container and focus without scrolling the page to the top', () => {
  const container = {
    isConnected: true,
    scrollTop: 910,
    scrollLeft: 0,
    style: { scrollBehavior: 'smooth' },
  };
  let focusOptions;
  const focused = {
    isConnected: true,
    focus: (options) => {
      focusOptions = options;
    },
  };
  const origin = captureArticleOrigin(null, {
    href: '/archives/page/2',
    route: { page: 'archive' },
    title: 'Archive',
    container,
    focused,
  });
  container.scrollTop = 0;
  restoreArticleOrigin(origin);
  assert.equal(container.scrollTop, 910);
  assert.equal(container.style.scrollBehavior, 'smooth');
  assert.deepEqual(focusOptions, { preventScroll: true });
});

test('article payload and related candidates stay separate from the background bootstrap', () => {
  const background = {
    route: 'archive',
    listing: { page: 2, total: 36, items: [{ id: 'existing-list-row' }] },
  };
  const snapshot = structuredClone(background);
  const bootstrap = {
    primary: { metadata: { name: 'detail' }, content: { content: 'current body' } },
    posts: [{ metadata: { name: 'related' } }],
  };
  const article = articleFromBootstrap(bootstrap, (post) => ({
    id: post.metadata.name,
    content: post.content?.content || '',
  }));
  assert.equal(article.id, 'detail');
  assert.equal(article.content, 'current body');
  assert.deepEqual(
    article.relatedPosts.map((post) => post.id),
    ['related'],
  );
  assert.deepEqual(background, snapshot);
  assert.equal(bootstrap.primary.relatedPosts, undefined);
});

test('missing origin, disconnected containers and absent related candidates are handled safely', () => {
  assert.doesNotThrow(() => restoreArticleOrigin(null));
  const container = { isConnected: false, scrollTop: 4 };
  restoreArticleOrigin({ container, scrollTop: 99, scrollLeft: 0 });
  assert.equal(container.scrollTop, 4);
  assert.equal(
    articleFromBootstrap({}, (value) => value),
    null,
  );
  assert.deepEqual(
    articleFromBootstrap({ primary: { id: 'detail' }, posts: null }, (value) => value).relatedPosts,
    [],
  );
});
