import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const base = new URL('../src/features/', import.meta.url),
  modules = new Map();
function moduleUrl(name) {
  if (!modules.has(name)) {
    const source = fs
      .readFileSync(new URL(name, base), 'utf8')
      .replace(
        /from\s+(['"])(\.\/[^'"]+\.js)(?:\?[^'"]*)?\1/g,
        (_, quote, path) => `from "${moduleUrl(path.slice(2))}"`,
      );
    modules.set(name, 'data:text/javascript;base64,' + Buffer.from(source).toString('base64'));
  }
  return modules.get(name);
}
const pager = await import(moduleUrl('data-pager.js'));
const { createArchiveYear } = await import(moduleUrl('archive-paging.js'));
const { createMomentFeed } = await import(moduleUrl('moment-paging.js'));
const { createGalleryGrid } = await import(moduleUrl('gallery-viewer.js'));
const React = {
  useRef: () => ({ current: null }),
  useState: (initial) => [typeof initial === 'function' ? initial() : initial, () => {}],
  useEffect() {},
  useLayoutEffect() {},
};
const jsx = {
  jsx: (type, props, key) => ({ type, props, key }),
  jsxs: (type, props, key) => ({ type, props, key }),
};
function nodes(value) {
  if (Array.isArray(value)) return value.flatMap(nodes);
  if (!value || typeof value !== 'object') return [];
  return [value, ...nodes(value.props?.children)];
}
function text(value) {
  if (Array.isArray(value)) return value.map(text).join('');
  if (value && typeof value === 'object') return text(value.props?.children);
  return value == null ? '' : String(value);
}
const find = (tree, predicate) => nodes(tree).filter(predicate);
const live = (tree) => find(tree, (node) => node.props?.['aria-live'] === 'polite').map(text);
const pageUrl = (page) => (page === 1 ? '/archives' : `/archives/page/${page}`);
const posts = (count) => Array.from({ length: count }, (_, id) => ({ id }));
function bottom(listing) {
  return pager.createDataPager(React, jsx)({ listing, pageUrl, label: '文章分页' });
}

test('archive top and bottom share four server pages and show all ten current-page articles', () => {
  const listing = { page: 1, size: 10, total: 36 };
  const rendered = [];
  const tree = createArchiveYear(
    React,
    jsx,
  )({
    year: '2026',
    posts: posts(10),
    listing,
    pageUrl,
    renderArticle: (post) => {
      rendered.push(post.id);
      return jsx.jsx('article', {});
    },
  });
  assert.deepEqual(live(tree), ['1 / 4']);
  assert.equal(rendered.length, 10);
  assert.match(text(tree), /本页 10 篇日志手记/);
  const topNext = find(tree, (n) => n.type === 'a' && text(n) === '下一页')[0];
  const lower = bottom(listing);
  assert.equal(topNext.props.href, '/archives/page/2');
  assert.equal(
    find(lower, (n) => n.type === 'a' && text(n) === '2')[0].props.href,
    topNext.props.href,
  );
  assert.equal(
    find(lower, (n) => n.props?.['aria-current'] === 'page')
      .map(text)
      .join(''),
    '1',
  );
  assert.equal(find(lower, (n) => n.props?.className?.includes('page-number')).length, 4);
});

test('archive page two updates the year, current page, and previous/next destinations', () => {
  const listing = { page: 2, size: 10, total: 36 };
  const tree = createArchiveYear(
    React,
    jsx,
  )({
    year: '2025',
    posts: posts(10),
    listing,
    pageUrl,
    renderArticle: (post) => jsx.jsx('article', { children: post.id }),
  });
  assert.deepEqual(live(tree), ['2 / 4']);
  assert.equal(text(find(tree, (n) => n.props?.className === 'archive-year-badge')[0]), '2025 年');
  assert.deepEqual(
    find(tree, (n) => n.type === 'a').map((n) => n.props.href),
    ['/archives', '/archives/page/3'],
  );
  assert.equal(
    find(bottom(listing), (n) => n.props?.['aria-current'] === 'page')
      .map(text)
      .join(''),
    '2',
  );
});

test('two year sections share the same server page and do not hide cross-year records', () => {
  const listing = { page: 2, size: 10, total: 36 };
  const rendered = [];
  const Section = createArchiveYear(React, jsx);
  const sections = [
    ['2026', 3],
    ['2025', 7],
  ].map(([year, count]) =>
    Section({
      year,
      posts: posts(count),
      listing,
      pageUrl,
      renderArticle: (post) => {
        rendered.push(post);
        return jsx.jsx('article', {});
      },
    }),
  );
  assert.equal(rendered.length, 10);
  assert.deepEqual(sections.flatMap(live), ['2 / 4', '2 / 4']);
  assert.deepEqual(
    sections.map((section) =>
      text(find(section, (n) => n.props?.className === 'archive-year-badge')[0]),
    ),
    ['2026 年', '2025 年'],
  );
});

test('the last archive page shows all six remaining records and disables next', () => {
  const listing = { page: 4, size: 10, total: 36 };
  let rendered = 0;
  const tree = createArchiveYear(
    React,
    jsx,
  )({
    year: '2025',
    posts: posts(6),
    listing,
    pageUrl,
    renderArticle: () => {
      rendered++;
      return jsx.jsx('article', {});
    },
  });
  assert.equal(rendered, 6);
  assert.deepEqual(live(tree), ['4 / 4']);
  assert.equal(
    find(tree, (n) => n.type === 'button' && text(n) === '下一页')[0].props.disabled,
    true,
  );
  assert.equal(find(tree, (n) => n.type === 'a')[0].props.href, '/archives/page/3');
});

test('moment header uses the same server page as its bottom pager', () => {
  globalThis.window = { location: { href: 'https://example.test/moments?page=2' } };
  const listing = { page: 2, size: 4, total: 13 };
  let rendered = 0;
  const tree = createMomentFeed(
    React,
    jsx,
  )({
    items: posts(4),
    year: 2025,
    filterKey: '',
    listing,
    renderMoment: () => {
      rendered++;
      return jsx.jsx('article', {});
    },
  });
  assert.deepEqual(live(tree), ['2 / 4']);
  assert.equal(rendered, 4);
  assert.equal(
    find(tree, (n) => n.type === 'a' && text(n) === '下一页')[0].props.href,
    '/moments?page=3',
  );
  const lower = pager.createDataPager(React, jsx)({ listing });
  assert.equal(
    find(lower, (n) => n.props?.['aria-current'] === 'page')
      .map(text)
      .join(''),
    '2',
  );
});

test('both gallery controls use server totals and retain all twelve rows on page two', () => {
  globalThis.window = { location: { href: 'https://example.test/photos?page=2' } };
  const listing = { page: 2, size: 12, total: 37 };
  const Card = () => {};
  const tree = createGalleryGrid(React, jsx)({ photos: posts(12), Card, listing });
  assert.deepEqual(live(tree), ['2 / 4', '2 / 4']);
  assert.equal(find(tree, (n) => n.type === Card).length, 12);
  const next = find(tree, (n) => n.type === 'a' && text(n) === '下一页');
  assert.deepEqual(
    next.map((n) => n.props.href),
    ['/photos?page=3', '/photos?page=3'],
  );
});

test('empty server lists normalize consistently to the first page without division by zero', () => {
  assert.deepEqual(pager.paginationState({ page: 1, size: 0, total: 0 }), {
    page: 1,
    pages: 1,
    size: 1,
    total: 0,
    hasPrevious: false,
    hasNext: false,
  });
  assert.equal(
    pager.createDataPager(React, jsx)({ listing: { page: 1, size: 10, total: 0 } }),
    null,
  );
});
