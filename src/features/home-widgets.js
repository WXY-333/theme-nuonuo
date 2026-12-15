// SPDX-License-Identifier: GPL-3.0-only
export function quoteText(data) {
  if (typeof data === 'string') return data.trim();
  if (!data || typeof data !== 'object') return '';
  for (const name of ['hitokoto', 'text', 'content', 'sentence', 'quote']) {
    if (typeof data[name] === 'string' && data[name].trim()) return data[name].trim();
  }
  return quoteText(data.data) || quoteText(data.result);
}
export async function fetchNowQuote(config, signal) {
  const address = config.url === undefined ? 'https://uapis.cn/api/v1/saying' : config.url.trim();
  if (!address) throw new Error('Quote address is empty');
  const url = new URL(address);
  if (!/^https?:$/.test(url.protocol)) throw new Error('Invalid quote API');
  const response = await fetch(url, {
    signal,
    credentials: 'omit',
    referrerPolicy: 'no-referrer',
    cache: 'no-store',
    headers: {
      Accept: 'application/json, text/plain',
    },
  });
  if (!response.ok) throw new Error('Quote unavailable');
  const body = await response.text();
  let data;
  try {
    data = JSON.parse(body);
  } catch {
    data = body;
  }
  const text = quoteText(data);
  if (!text || /<\/?(?:html|script|body)\b/i.test(text)) throw new Error('Invalid quote response');
  return text.slice(0, 2000);
}
export function createNowWidget(React, jsx) {
  return function NowWidget({ config, fallback = '' }) {
    const [state, setState] = React.useState({});
    React.useEffect(() => {
      if (!config.enabled) {
        setState({});
        return;
      }
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 8000);
      let disposed = false;
      setState({
        loading: true,
      });
      fetchNowQuote(config, controller.signal)
        .then((text) => {
          if (!disposed)
            setState({
              text,
            });
        })
        .catch(() => {
          if (!disposed)
            setState({
              error: true,
            });
        })
        .finally(() => clearTimeout(timeout));
      return () => {
        disposed = true;
        clearTimeout(timeout);
        controller.abort();
      };
    }, [config.enabled, config.url]);
    const text = (config.enabled ? state.text : '') || fallback;
    return jsx.jsxs(React.Fragment, {
      children: [
        jsx.jsx('p', {
          children: text || (state.loading ? '正在获取一言…' : '暂无此刻内容'),
        }),
        jsx.jsx('footer', {
          children: config.enabled
            ? state.text
              ? '一言 · 此刻'
              : state.error
                ? '一言暂不可用，显示手动文案'
                : '一言同步中'
            : '最近更新 · 今天',
        }),
      ],
    });
  };
}
export function createHeroPhoto(React, jsx) {
  return function HeroPhoto({ url = '', caption = 'Summer 2026', icon }) {
    const [failed, setFailed] = React.useState(false);
    React.useEffect(() => setFailed(false), [url]);
    return jsx.jsxs('div', {
      className: 'hero-polaroid-content',
      children: [
        jsx.jsx('div', {
          className: 'hero-polaroid-picture',
          children:
            url && !failed
              ? jsx.jsx('img', {
                  src: url,
                  alt: caption,
                  width: 224,
                  height: 224,
                  decoding: 'async',
                  onError: () => setFailed(true),
                })
              : icon,
        }),
        jsx.jsx('span', {
          className: 'hero-polaroid-caption',
          children: caption,
        }),
      ],
    });
  };
}
