// SPDX-License-Identifier: GPL-3.0-only
import { fetchNowQuote } from './home-widgets.js';
const clean = (value) => (typeof value === 'string' ? value.trim() : '');
export function heroQuoteSequence(welcome, quotes = []) {
  return [
    welcome,
    ...quotes
      .filter((value) => clean(value))
      .slice(0, 3)
      .map((value) => {
        const chars = Array.from(clean(value));
        return chars.length > 120 ? chars.slice(0, 120).join('') + '…' : chars.join('');
      }),
  ];
}
export async function fetchHeroQuotes(url, signal) {
  const results = await Promise.allSettled(
    Array.from(
      {
        length: 3,
      },
      () =>
        fetchNowQuote(
          {
            url,
          },
          signal,
        ),
    ),
  );
  return results.filter((result) => result.status === 'fulfilled').map((result) => result.value);
}
export function createUseHeroQuotes(React) {
  return function useHeroQuotes({ welcome, enabled = false, url, manual = [], cycle = 0 }) {
    const endpoint = url === undefined ? 'https://uapis.cn/api/v1/saying' : clean(url);
    const [state, setState] = React.useState({
      endpoint: '',
      cycle: -1,
      quotes: [],
    });
    React.useEffect(() => {
      if (enabled !== true || !endpoint) return;
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 8000);
      let disposed = false;
      fetchHeroQuotes(endpoint, controller.signal)
        .then((quotes) => {
          if (!disposed)
            setState({
              endpoint,
              cycle,
              quotes,
            });
        })
        .catch(() => {
          if (!disposed)
            setState({
              endpoint,
              cycle,
              quotes: [],
            });
        })
        .finally(() => clearTimeout(timeout));
      return () => {
        disposed = true;
        clearTimeout(timeout);
        controller.abort();
      };
    }, [enabled, endpoint, cycle]);
    const current = state.endpoint === endpoint && state.cycle === cycle;
    const lines = React.useMemo(() => {
      if (enabled === true) return heroQuoteSequence(welcome, current ? state.quotes : []);
      const lines = manual
        .map(clean)
        .filter(Boolean)
        .map((text) => Array.from(text).slice(0, 18).join(''));
      return [...new Set([welcome, '写下生活，收藏时光', ...lines])];
    }, [welcome, enabled, current, state, manual]);
    return {
      lines,
      loading: enabled === true && Boolean(endpoint) && !current,
    };
  };
}
