// SPDX-License-Identifier: GPL-3.0-only
// All controls for a server page use this same metadata.
export function paginationState(listing = {}) {
  const size = Math.max(1, Math.floor(Number(listing.size) || 1));
  const total = Math.max(0, Number(listing.total) || 0);
  const pages = Math.max(1, Math.floor(Number(listing.totalPages ?? Math.ceil(total / size)) || 1));
  const page = Math.min(pages, Math.max(1, Math.floor(Number(listing.page) || 1)));
  return {
    page,
    pages,
    size,
    total,
    hasPrevious: page > 1,
    hasNext: page < pages,
  };
}
export function pageControl(jsx, { href, disabled, onClick, ...props }) {
  return href && !disabled
    ? jsx.jsx('a', {
        ...props,
        href,
        onClick,
      })
    : jsx.jsx('button', {
        ...props,
        type: 'button',
        disabled,
        onClick,
      });
}
export function largestPage(...listings) {
  return listings
    .filter(Boolean)
    .sort(
      (a, b) =>
        Math.ceil((b.total || 0) / (b.size || 1)) - Math.ceil((a.total || 0) / (a.size || 1)),
    )[0];
}
export function dataPageUrl(page, key = 'page') {
  const url = new URL(window.location.href);
  if (page <= 1) url.searchParams.delete(key);
  else url.searchParams.set(key, String(page));
  return url.pathname + url.search + url.hash;
}
export function createDataPager(React, jsx) {
  return function DataPager({ listing, label = '内容分页', queryKey = 'page', pageUrl }) {
    const hrefFor = pageUrl || ((page) => dataPageUrl(page, queryKey));
    const { page, pages } = paginationState(listing || {});
    if (pages <= 1) return null;
    const numbers = [...new Set([1, page - 2, page - 1, page, page + 1, page + 2, pages])]
      .filter((n) => n >= 1 && n <= pages)
      .sort((a, b) => a - b);
    return jsx.jsxs('nav', {
      className: 'pagination',
      'aria-label': label,
      children: [
        page > 1
          ? jsx.jsx('a', {
              className: 'page-turn',
              href: hrefFor(page - 1),
              children: '‹',
            })
          : null,
        ...numbers.flatMap((n, at) => [
          at && n > numbers[at - 1] + 1
            ? jsx.jsx(
                'span',
                {
                  children: '…',
                },
                `gap-${n}`,
              )
            : null,
          n === page
            ? jsx.jsx(
                'span',
                {
                  className: 'page-number active',
                  'aria-current': 'page',
                  children: n,
                },
                n,
              )
            : jsx.jsx(
                'a',
                {
                  className: 'page-number',
                  href: hrefFor(n),
                  children: n,
                },
                n,
              ),
        ]),
        page < pages
          ? jsx.jsx('a', {
              className: 'page-turn',
              href: hrefFor(page + 1),
              children: '›',
            })
          : null,
      ],
    });
  };
}
