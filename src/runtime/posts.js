// SPDX-License-Identifier: GPL-3.0-only
import { paginationState } from '../features/data-pager.js';
export function plainText(n = '') {
  return n
    .replace(/<[^>]*>/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}
export const formatMonthDay = (n) => {
  if (!n) return '';
  const r = new Date(n);
  return Number.isNaN(r.getTime())
    ? n
    : `${String(r.getMonth() + 1).padStart(2, '0')}月${String(r.getDate()).padStart(2, '0')}日`;
};
export function normalizePost(n) {
  const r = n.content?.content ?? '';
  const u = n.content?.raw ?? '';
  const c = plainText(n.status?.excerpt || r).slice(0, 150);
  const d = plainText(r || c).length;
  const f = n.owner ?? n.contributors?.[0];
  const x = f?.displayName || f?.name;
  return {
    id: n.metadata?.name || n.status?.permalink || n.spec?.title || 'post',
    cover: n.spec?.cover || '',
    category: n.categories?.[0]?.spec?.displayName || '未分类',
    categoryId: n.categories?.[0]?.metadata?.name || '',
    tags: n.tags?.map((g) => g.spec?.displayName).filter((g) => !!g) ?? [],
    title: n.spec?.title || '未命名文章',
    excerpt: c || '这篇文章还没有摘要。',
    date: formatMonthDay(n.spec?.publishTime),
    views: n.stats?.visit ?? 0,
    comments: n.stats?.comment ?? 0,
    likes: n.stats?.upvote ?? 0,
    readTime: `${Math.max(1, Math.ceil(d / 300))} 分钟`,
    author: x
      ? {
          name: x,
          avatar: f?.avatar,
          permalink: f?.permalink,
        }
      : void 0,
    permalink: n.status?.permalink,
    content: r,
    rawContent: u,
    publishedAt: n.spec?.publishTime,
    pinned: !!n.spec?.pinned,
    priority: Number(n.spec?.priority ?? 0),
  };
}
export function readPostPaging(n) {
  if (!n?.listing) return;
  const state = paginationState(n.listing);
  return {
    ...state,
    totalPages: state.pages,
    prevUrl: n.listing.prevUrl,
    nextUrl: n.listing.nextUrl,
  };
}
export function mapPagePosts(n, r) {
  let u =
    n?.route === 'archive'
      ? n?.listing?.items?.flatMap((year) =>
          (year.months ?? []).flatMap((month) => month.posts ?? []),
        )
      : (n?.listing?.items ?? n?.posts);
  if (!n) return r;
  if (!u?.length) return n.route === 'post' && n.primary ? [normalizePost(n.primary)] : [];
  const c = n.primary?.metadata?.name;
  !n.listing &&
    n.route === 'category' &&
    c &&
    (u = u.filter((f) => f.categories?.some((x) => x.metadata?.name === c)));
  !n.listing &&
    n.route === 'tag' &&
    c &&
    (u = u.filter((f) => f.tags?.some((x) => x.metadata?.name === c)));
  const d = u.map(normalizePost);
  if (n.route === 'post' && n.primary) {
    const f = normalizePost(n.primary);
    const x = d.findIndex((g) => g.id === f.id);
    x >= 0 ? (d[x] = f) : d.unshift(f);
  }
  return d;
}
