export function archivePage(total, requested, size = 4) {
  const pages = Math.max(1, Math.ceil(total / size));
  const page = Math.min(pages - 1, Math.max(0, requested));
  return {page, pages, start: page * size, end: Math.min(total, (page + 1) * size)};
}

export function createArchiveYear(React, jsx) {
  return function ArchiveYear({year, posts, renderArticle}) {
    const ref = React.useRef(null);
    const [requested, setPage] = React.useState(0);
    const [size, setSize] = React.useState(4);
    const current = archivePage(posts.length, requested, size);
    React.useLayoutEffect(() => {
      const section = ref.current, layout = section?.closest('.latest-layout');
      const sidebar = layout?.querySelector('.archive-layout-side');
      if (!section || !sidebar) return;
      let frame = 0;
      const update = () => {
        frame = 0;
        const card = section.querySelector('.archive-space-timeline>article');
        if (!card || sidebar.getBoundingClientRect().left < section.getBoundingClientRect().right - 4) { setSize(4); return; }
        const header = section.querySelector('header');
        const available = sidebar.offsetHeight - (header?.offsetHeight || 60) - 48;
        setSize(Math.max(1, Math.min(6, Math.floor(available / (card.offsetHeight + 24)))));
      };
      const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
      const observer = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(schedule);
      observer?.observe(sidebar);
      window.addEventListener('resize', schedule, {passive: true}); update();
      return () => { cancelAnimationFrame(frame); observer?.disconnect(); window.removeEventListener('resize', schedule); };
    }, [posts]);
    const navigate = next => {
      setPage(next);
      const section = ref.current, root = section?.closest('.scroll');
      if (!section || !root) return;
      const header = document.querySelector('.header');
      const top = root.getBoundingClientRect().top;
      const visibleTop = Math.max(top + 16, header?.getBoundingClientRect().bottom + 16 || top + 16);
      if (section.getBoundingClientRect().top < visibleTop) root.scrollTop += section.getBoundingClientRect().top - visibleTop;
    };
    return jsx.jsxs('section', {ref, className: 'archive-year-paged space-y-6', children: [
      jsx.jsxs('header', {className: 'archive-space-year archive-year-toolbar', children: [
        jsx.jsxs('strong', {className: 'archive-year-badge', children: [year, ' 年']}),
        jsx.jsx('span', {className: 'archive-year-count', children: `共 ${posts.length} 篇日志手记`}),
        jsx.jsxs('nav', {className: 'archive-year-pagination', 'aria-label': `${year} 年文章翻页`, children: [
          jsx.jsx('button', {type: 'button', disabled: current.page === 0, onClick: () => navigate(current.page - 1), children: '上一页'}),
          jsx.jsx('span', {'aria-live': 'polite', children: `${current.page + 1} / ${current.pages}`}),
          jsx.jsx('button', {type: 'button', disabled: current.page === current.pages - 1, onClick: () => navigate(current.page + 1), children: '下一页'})
        ]})
      ]}),
      jsx.jsx('div', {className: 'archive-space-timeline relative space-y-6', children: posts.slice(current.start, current.end).map(renderArticle)})
    ]});
  };
}
