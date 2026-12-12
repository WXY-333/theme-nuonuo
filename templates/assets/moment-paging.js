export function createMomentFeed(React, jsx) {
  const pageSize = 4;
  return function MomentFeed({items, year, filterKey, renderMoment}) {
    const ref = React.useRef(null);
    const [selection, setSelection] = React.useState({key: filterKey, page: 0});
    const pages = Math.max(1, Math.ceil(items.length / pageSize));
    const page = selection.key === filterKey ? Math.min(selection.page, pages - 1) : 0;
    const navigate = next => {
      setSelection({key: filterKey, page: next});
      const section = ref.current, root = section?.closest('.scroll');
      if (!section || !root) return;
      const top = root.getBoundingClientRect().top;
      const visibleTop = Math.max(top + 16, (document.querySelector('.header')?.getBoundingClientRect().bottom || top) + 16);
      if (section.getBoundingClientRect().top < visibleTop) root.scrollTop += section.getBoundingClientRect().top - visibleTop;
    };
    React.useEffect(() => {
      setSelection({key: filterKey, page: 0});
    }, [filterKey]);
    const navigation = position => jsx.jsxs('nav', {className: 'archive-year-pagination', 'aria-label': `片刻${position}翻页`, children: [
      jsx.jsx('button', {type: 'button', disabled: !page, onClick: () => navigate(page - 1), children: '上一页'}),
      jsx.jsx('span', {'aria-live': 'polite', children: `${page + 1} / ${pages}`}),
      jsx.jsx('button', {type: 'button', disabled: page === pages - 1, onClick: () => navigate(page + 1), children: '下一页'})
    ]});
    return jsx.jsxs('section', {ref, className: 'moment-feed-paged space-y-6 lg:col-span-8 xl:col-span-9', children: [
      jsx.jsxs('header', {className: 'archive-year-toolbar', children: [
        jsx.jsx('strong', {className: 'archive-year-badge', children: `${year} 年`}),
        jsx.jsx('span', {className: 'archive-year-count', children: `共 ${items.length} 条片刻`}),
        navigation('顶部')
      ]}),
      jsx.jsxs('div', {className: 'moments-timeline-list relative space-y-5', children: [
        jsx.jsx('span', {className: 'moments-timeline-axis', 'aria-hidden': true}),
        ...items.slice(page * pageSize, (page + 1) * pageSize).map(renderMoment),
        !items.length ? jsx.jsx('p', {className: 'component-empty is-large panel', children: '当前筛选下暂无片刻'}) : null
      ]})
    ]});
  };
}
