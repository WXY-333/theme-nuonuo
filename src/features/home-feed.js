// SPDX-License-Identifier: GPL-3.0-only
import { createUsePostPage } from './post-data.js';
export function createHomeFeed(React, jsx, mapPost = (value) => value) {
  const usePostPage = createUsePostPage(React);
  return function HomeFeed({ posts, layout, Card, onOpen, categoryName = '' }) {
    const ref = React.useRef(null);
    const live = !!window.__SERENITY_HALO__;
    const initial = live && !categoryName ? window.__SERENITY_HALO__.listing : null;
    const [page, setPage] = React.useState(() => Math.max(0, (initial?.page || 1) - 1));
    const [size, setSize] = React.useState(() => Math.min(48, Math.max(1, initial?.size || 12)));
    const remote = usePostPage(
      {
        page: page + 1,
        size,
        categoryName,
      },
      {
        enabled: live,
        initial,
      },
    );
    const visiblePosts = live ? (remote.data?.items || []).map(mapPost) : posts;
    const total = live ? remote.data?.total || 0 : posts.length;
    const previousLayout = React.useRef(layout);
    React.useEffect(() => {
      if (previousLayout.current !== layout) {
        previousLayout.current = layout;
        setPage(0);
      }
    }, [layout]);
    React.useEffect(() => {
      if (
        live &&
        remote.status === 'ready' &&
        remote.data &&
        page >= Math.max(1, remote.data.totalPages)
      )
        setPage(Math.max(0, remote.data.totalPages - 1));
    }, [live, remote.status, remote.data, page]);
    React.useLayoutEffect(() => {
      const column = ref.current,
        parent = column?.closest('.latest-layout');
      const sidebar = parent?.querySelector('.blog-widgets');
      if (!column || !sidebar) return;
      let frame = 0;
      const update = () => {
        frame = 0;
        const grid = column.querySelector('.standard-post-timeline');
        const card = grid?.firstElementChild;
        if (!card) return;
        const box = column.getBoundingClientRect(),
          side = sidebar.getBoundingClientRect();
        if (getComputedStyle(sidebar).display === 'none' || side.left < box.right - 4) {
          setSize(12);
          return;
        }
        const cols =
          getComputedStyle(grid).gridTemplateColumns.split(' ').filter(Boolean).length || 1;
        const gap = parseFloat(getComputedStyle(grid).rowGap) || 24;
        const height = Math.max(
          ...[...grid.children].slice(0, cols).map((node) => node.getBoundingClientRect().height),
        );
        if (!height || !side.height) {
          setSize(12);
          return;
        }
        const rows = Math.max(
          1,
          Math.min(16, Math.round(Math.max(0, side.height - 60 + gap) / (height + gap))),
        );
        setSize(rows * cols);
      };
      const schedule = () => {
        if (!frame) frame = requestAnimationFrame(update);
      };
      const observer = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(schedule);
      observer?.observe(sidebar);
      observer?.observe(parent);
      const grid = column.querySelector('.standard-post-timeline');
      if (grid) observer?.observe(grid);
      window.addEventListener('resize', schedule, {
        passive: true,
      });
      update();
      return () => {
        cancelAnimationFrame(frame);
        observer?.disconnect();
        window.removeEventListener('resize', schedule);
      };
    }, [layout, posts.length]);
    const pages = Math.max(1, Math.ceil(total / size)),
      current = Math.min(page, pages - 1);
    const numbers = [
      ...new Set([0, current - 2, current - 1, current, current + 1, current + 2, pages - 1]),
    ]
      .filter((index) => index >= 0 && index < pages)
      .sort((a, b) => a - b);
    const navigate = (next) => {
      setPage(next);
      const root = ref.current?.closest('.scroll');
      if (root && ref.current)
        root.scrollTop = Math.max(
          0,
          root.scrollTop +
            ref.current.getBoundingClientRect().top -
            root.getBoundingClientRect().top -
            130,
        );
    };
    return jsx.jsxs('div', {
      ref,
      className: 'post-column home-auto-feed',
      children: [
        jsx.jsx('div', {
          className: 'post-list',
          children: jsx.jsx('div', {
            className: `standard-post-timeline layout-${layout}`,
            children: (live ? visiblePosts : posts.slice(current * size, (current + 1) * size)).map(
              (post, index) =>
                jsx.jsx(
                  Card,
                  {
                    post,
                    index: current * size + index,
                    onOpen,
                  },
                  post.id,
                ),
            ),
          }),
        }),
        live && remote.status === 'loading'
          ? jsx.jsx('p', {
              role: 'status',
              children: '正在加载文章…',
            })
          : null,
        live && remote.status === 'error'
          ? jsx.jsxs('p', {
              role: 'status',
              children: [
                '文章加载失败。',
                jsx.jsx('button', {
                  type: 'button',
                  onClick: remote.retry,
                  children: '重试',
                }),
              ],
            })
          : null,
        pages > 1
          ? jsx.jsxs('nav', {
              className: 'pagination',
              'aria-label': '首页文章分页',
              children: [
                jsx.jsx('button', {
                  className: 'page-turn',
                  type: 'button',
                  disabled: !current,
                  onClick: () => navigate(current - 1),
                  children: '‹',
                }),
                ...numbers.flatMap((index, at) => [
                  at && index > numbers[at - 1] + 1
                    ? jsx.jsx(
                        'span',
                        {
                          'aria-hidden': true,
                          children: '…',
                        },
                        `gap-${index}`,
                      )
                    : null,
                  jsx.jsx(
                    'button',
                    {
                      type: 'button',
                      className: `page-number${index === current ? ' active' : ''}`,
                      'aria-current': index === current ? 'page' : undefined,
                      onClick: () => navigate(index),
                      children: index + 1,
                    },
                    index,
                  ),
                ]),
                jsx.jsx('button', {
                  className: 'page-turn',
                  type: 'button',
                  disabled: current === pages - 1,
                  onClick: () => navigate(current + 1),
                  children: '›',
                }),
              ],
            })
          : null,
      ],
    });
  };
}
