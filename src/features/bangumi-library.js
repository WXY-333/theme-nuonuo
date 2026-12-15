// SPDX-License-Identifier: GPL-3.0-only
const STATUSES = {
  全部: 0,
  想看: 1,
  在追: 2,
  已看: 3,
};
export class BangumiError extends Error {
  constructor(code) {
    super(code);
    this.name = 'BangumiError';
    this.code = code;
  }
}
export function normalizeBangumis(payload) {
  if (!payload || !Array.isArray(payload.items)) throw new BangumiError('format');
  const text = (value) =>
    typeof value === 'string' ? value.trim() : typeof value === 'number' ? String(value) : '';
  const link = (value) => {
    try {
      const url = new URL(text(value), location.origin);
      return text(value) && /^https?:$/.test(url.protocol) ? url.href : '';
    } catch {
      return '';
    }
  };
  const status = Number(payload.status) || 0;
  const items = payload.items.flatMap((entry, index) => {
    const spec = entry?.spec;
    if (!spec || !text(spec.title)) return [];
    return [
      {
        metadata: {
          name: text(entry.metadata?.name) || `${payload.typeNum || 1}-${text(spec.id) || index}`,
        },
        spec: {
          title: text(spec.title),
          id: text(spec.id),
          type: text(spec.type),
          area: text(spec.area),
          cover: link(spec.cover),
          totalCount: text(spec.totalCount),
          follow: text(spec.follow),
          view: text(spec.view),
          score: text(spec.score),
          des: text(spec.des),
          url: link(spec.url),
          watchStatus: ['', '想看', '在追', '已看'][status] || '已收录',
        },
      },
    ];
  });
  const page = Math.max(1, Number(payload.page) || 1),
    size = Math.max(1, Number(payload.size) || 10);
  return {
    items,
    page,
    size,
    total: Math.max(0, Number(payload.total) || 0),
    status,
    typeNum: Number(payload.typeNum) === 2 ? 2 : 1,
  };
}
export async function fetchBangumis({
  page = 1,
  status = 0,
  typeNum = 1,
  size = 8,
  signal,
  timeoutMs = 15000,
} = {}) {
  if (signal?.aborted) throw new DOMException('Aborted', 'AbortError');
  const controller = new AbortController();
  let timedOut = false;
  const cancel = () => controller.abort();
  signal?.addEventListener('abort', cancel, {
    once: true,
  });
  const timer = setTimeout(() => {
    timedOut = true;
    controller.abort();
  }, timeoutMs);
  try {
    const url = new URL('/bangumis', location.origin);
    // Match page size to the selected two-row desktop layout.
    url.search = new URLSearchParams({
      'mochi-data': '1',
      page: String(page),
      status: String(status),
      typeNum: String(typeNum),
      size: String(size),
    }).toString();
    const response = await fetch(url, {
      signal: controller.signal,
      credentials: 'same-origin',
      cache: 'no-store',
      headers: {
        Accept: 'text/html',
      },
    });
    if (!response.ok)
      throw new BangumiError(
        response.status === 404
          ? 'missing'
          : response.status === 401 || response.status === 403
            ? 'permission'
            : 'service',
      );
    const doc = new DOMParser().parseFromString(await response.text(), 'text/html');
    const node = doc.getElementById('serenity-bangumi-data');
    if (!node) throw new BangumiError('format');
    let data;
    try {
      data = JSON.parse(node.textContent);
    } catch {
      throw new BangumiError('format');
    }
    return normalizeBangumis(data);
  } catch (error) {
    if (signal?.aborted) throw new DOMException('Aborted', 'AbortError');
    if (timedOut) throw new BangumiError('timeout');
    throw error instanceof BangumiError ? error : new BangumiError('network');
  } finally {
    clearTimeout(timer);
    signal?.removeEventListener('abort', cancel);
  }
}
export function createUseBangumis(React) {
  return function useBangumis(statusName, enabled = true) {
    const [columns, updateColumns] = React.useState(() => {
      try {
        return localStorage.getItem('mochi-bangumi-columns') === '8' ? 8 : 4;
      } catch {
        return 4;
      }
    });
    const setColumns = (value) => {
      updateColumns(value === 8 ? 8 : 4);
      try {
        localStorage.setItem('mochi-bangumi-columns', String(value === 8 ? 8 : 4));
      } catch {}
    };
    const [typeNum, setTypeNum] = React.useState(1);
    const [selection, setSelection] = React.useState({
      key: '',
      page: 1,
    });
    const [generation, reload] = React.useState(0);
    const status = STATUSES[statusName] ?? 0;
    const key = `${typeNum}:${status}:${columns}`,
      page = selection.key === key ? selection.page : 1;
    const [state, setState] = React.useState({
      key: '',
      phase: 'loading',
      data: null,
    });
    React.useEffect(() => {
      if (!enabled) return;
      let disposed = false;
      const controller = new AbortController();
      setState({
        key,
        phase: 'loading',
        data: null,
      });
      Promise.resolve()
        .then(() =>
          fetchBangumis({
            page,
            status,
            typeNum,
            size: columns * 2,
            signal: controller.signal,
          }),
        )
        .then((data) => {
          if (!disposed)
            setState({
              key,
              phase: 'ready',
              data,
            });
        })
        .catch((error) => {
          if (!disposed && !controller.signal.aborted)
            setState({
              key,
              phase: error.code || 'service',
              data: null,
            });
        });
      return () => {
        disposed = true;
        controller.abort();
      };
    }, [key, page, generation, enabled]);
    return {
      phase: state.key === key ? state.phase : 'loading',
      data: state.key === key ? state.data : null,
      columns,
      setColumns,
      typeNum,
      setTypeNum,
      page,
      setPage: (value) =>
        setSelection({
          key,
          page: value,
        }),
      retry: () => reload((value) => value + 1),
    };
  };
}
export function createBangumiControls(React, jsx) {
  return function BangumiControls({ state, position = 'top', statusName = '??', onStatusChange }) {
    const messages = {
      loading: ['正在读取追番数据', '正在从追番插件获取哔哩哔哩收藏，请稍候。'],
      missing: [
        '追番数据入口未找到',
        '请确认追番插件已启用，且当前主题已更新至支持该插件的安装包。',
      ],
      permission: ['暂时无法访问追番数据', '请检查追番插件及站点的访问权限配置。'],
      timeout: ['读取追番数据超时', '哔哩哔哩响应较慢，请稍后重试。'],
      format: ['追番数据格式暂不兼容', '请确认使用追番插件 1.4.0，并更新主题安装包。'],
      service: [
        '追番数据暂时无法读取',
        '请检查插件中的 Bilibili ID、公开追番追剧设置，或稍后重试。',
      ],
      network: ['追番请求未完成', '请检查网络连接后重试。'],
    };
    const data = state.data,
      pages = Math.max(1, Math.ceil((data?.total || 0) / (data?.size || 10)));
    const navigate = (next) => {
      state.setPage(next);
      const page = document.querySelector('.series-space-page'),
        root = page?.closest('.scroll');
      if (root && page)
        root.scrollTop = Math.max(
          0,
          root.scrollTop +
            page.getBoundingClientRect().top -
            root.getBoundingClientRect().top -
            120,
        );
    };
    const pager = jsx.jsxs('nav', {
      className: 'archive-year-pagination',
      'aria-label': '追番分页',
      children: [
        jsx.jsx('button', {
          type: 'button',
          disabled: state.phase !== 'ready' || state.page <= 1,
          onClick: () => navigate(state.page - 1),
          children: '上一页',
        }),
        jsx.jsx('span', {
          'aria-live': 'polite',
          children: `${state.page} / ${pages}`,
        }),
        jsx.jsx('button', {
          type: 'button',
          disabled: state.phase !== 'ready' || state.page >= pages,
          onClick: () => navigate(state.page + 1),
          children: '下一页',
        }),
      ],
    });
    if (position === 'layout')
      return jsx.jsx('nav', {
        className: 'mochi-bangumi-layout',
        'aria-label': '\u5361\u7247\u5217\u6570',
        children: [4, 8].map((value) =>
          jsx.jsxs(
            'button',
            {
              type: 'button',
              'aria-pressed': state.columns === value,
              onClick: () => state.setColumns(value),
              children: [
                jsx.jsx('span', {
                  className: 'mochi-bangumi-layout-icon',
                  'aria-hidden': true,
                  style: {
                    gridTemplateColumns: `repeat(${value === 4 ? 2 : 4}, 3px)`,
                  },
                  children: Array.from(
                    {
                      length: value === 4 ? 4 : 8,
                    },
                    (_, i) => jsx.jsx('i', {}, i),
                  ),
                }),
                `${value}\u5217`,
              ],
            },
            value,
          ),
        ),
      });
    if (position === 'pager') return state.phase === 'ready' ? pager : null;
    if (position === 'bottom') return state.phase === 'ready' && pages > 1 ? pager : null;
    const message = messages[state.phase] || messages.service;
    return jsx.jsxs('section', {
      className: 'mochi-bangumi-controls',
      children: [
        jsx.jsxs('div', {
          className: 'mochi-bangumi-toolbar',
          children: [
            jsx.jsxs('div', {
              className: 'mochi-bangumi-types',
              'aria-label': '收藏类型',
              children: [1, 2].map((type) =>
                jsx.jsx(
                  'button',
                  {
                    type: 'button',
                    'aria-pressed': state.typeNum === type,
                    onClick: () => state.setTypeNum(type),
                    children: type === 1 ? '追番' : '追剧',
                  },
                  type,
                ),
              ),
            }),
            data
              ? jsx.jsx('span', {
                  className: 'mochi-bangumi-count',
                  children: `共 ${data.total} 部 · 每页 ${data.size} 部`,
                })
              : null,
            onStatusChange
              ? jsx.jsx('nav', {
                  className: 'mochi-bangumi-statuses',
                  'aria-label': '观看状态',
                  children: Object.keys(STATUSES).map((name) =>
                    jsx.jsx(
                      'button',
                      {
                        type: 'button',
                        'aria-pressed': statusName === name,
                        onClick: () => onStatusChange(name),
                        children: name,
                      },
                      name,
                    ),
                  ),
                })
              : null,
          ],
        }),
        state.phase !== 'ready'
          ? jsx.jsxs('div', {
              className: 'mochi-bangumi-notice',
              role: 'status',
              children: [
                jsx.jsx('strong', {
                  children: message[0],
                }),
                jsx.jsx('p', {
                  children: message[1],
                }),
                state.phase !== 'loading'
                  ? jsx.jsx('button', {
                      type: 'button',
                      onClick: state.retry,
                      children: '重新加载',
                    })
                  : null,
              ],
            })
          : null,
      ],
    });
  };
}
