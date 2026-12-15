// SPDX-License-Identifier: GPL-3.0-only
const endpoint = '/apis/online-user.zyx2012.cn/v1alpha1/stats/summary';
export async function fetchOnlineSummary(signal) {
  const response = await fetch(endpoint, {
    credentials: 'same-origin',
    headers: {
      Accept: 'application/json',
    },
    cache: 'no-store',
    signal,
  });
  if (response.status === 404) throw new Error('请安装并启用「在线显示」插件');
  if (!response.ok) throw new Error('在线统计暂不可用，请检查在线显示插件配置');
  const data = await response.json();
  if (
    !Number.isInteger(data.total) ||
    data.total < 0 ||
    !Number.isInteger(data.activePages) ||
    data.activePages < 0
  )
    throw new Error('在线统计返回异常，请检查在线显示插件');
  return {
    total: data.total,
    pages: data.activePages,
    interval: Math.max(20000, Math.min(120000, Number(data.refreshRate || 20) * 1000)),
  };
}
export function createOnlineFooter(React, jsx) {
  return function OnlineFooter() {
    const [state, setState] = React.useState({
      loading: true,
    });
    React.useEffect(() => {
      let disposed = false,
        timer = 0,
        controller = null,
        busy = false;
      const update = async () => {
        if (disposed || busy || document.hidden) return;
        busy = true;
        controller = new AbortController();
        let interval = 30000;
        try {
          const value = await fetchOnlineSummary(controller.signal);
          if (!disposed) setState(value);
          interval = value.interval;
        } catch (error) {
          if (!disposed && !controller.signal.aborted)
            setState({
              error: error.message || '在线统计暂不可用',
            });
        } finally {
          busy = false;
          if (!disposed) {
            clearTimeout(timer);
            timer = setTimeout(update, interval);
          }
        }
      };
      const visible = () => {
        if (!document.hidden) {
          clearTimeout(timer);
          update();
        }
      };
      document.addEventListener('visibilitychange', visible);
      window.addEventListener('online-monitor:registered', visible);
      update();
      return () => {
        disposed = true;
        clearTimeout(timer);
        controller?.abort();
        document.removeEventListener('visibilitychange', visible);
        window.removeEventListener('online-monitor:registered', visible);
      };
    }, []);
    if (state.loading)
      return jsx.jsx('span', {
        className: 'space-crafted-footer-stat',
        children: '正在读取在线人数…',
      });
    if (state.error)
      return jsx.jsx('span', {
        className: 'space-crafted-footer-stat online-footer-warning',
        role: 'status',
        children: state.error,
      });
    return jsx.jsxs('span', {
      className: 'space-crafted-footer-stat',
      children: [
        '此刻有 ',
        jsx.jsx('strong', {
          children: state.total,
        }),
        ' 位小伙伴正在逛 ',
        jsx.jsx('strong', {
          children: state.pages,
        }),
        ' 个页面',
      ],
    });
  };
}
