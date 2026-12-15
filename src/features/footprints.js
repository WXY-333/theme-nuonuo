// SPDX-License-Identifier: GPL-3.0-only
const FOOTPRINT_PAGE = '/footprints';
export class FootprintLoadError extends Error {
  constructor(code, message) {
    super(message);
    this.name = 'FootprintLoadError';
    this.code = code;
  }
}
export function normalizeFootprints(records) {
  if (!Array.isArray(records)) throw new FootprintLoadError('format', 'Unsupported footprint data');
  const text = (value) => (typeof value === 'string' ? value.trim() : '');
  return records.flatMap((record, index) => {
    const spec = record?.spec;
    if (
      !spec ||
      spec.longitude == null ||
      spec.latitude == null ||
      String(spec.longitude).trim() === '' ||
      String(spec.latitude).trim() === ''
    )
      return [];
    const longitude = Number(spec.longitude),
      latitude = Number(spec.latitude);
    if (
      !Number.isFinite(longitude) ||
      !Number.isFinite(latitude) ||
      Math.abs(longitude) > 180 ||
      Math.abs(latitude) > 90
    )
      return [];
    return [
      {
        id: text(record.metadata?.name) || `footprint-${index}`,
        name: text(spec.name) || text(spec.address) || '未命名足迹',
        description: text(spec.description),
        longitude,
        latitude,
        address: text(spec.address),
        type: text(spec.footprintType) || '足迹',
        image: text(spec.image),
        article: text(spec.article),
        createdAt: text(spec.createTime) || text(record.metadata?.creationTimestamp),
      },
    ];
  });
}
export function parseFootprintPage(markup) {
  const doc = new DOMParser().parseFromString(markup, 'text/html');
  if (doc.body?.id !== 'footprint-page')
    throw new FootprintLoadError('format', 'Not a footprint page');
  const script = [...doc.scripts].find((node) =>
    /window\s*\.\s*FOOTPRINT_CONFIG\s*=/.test(node.textContent),
  );
  const source = script?.textContent || '';
  const property = /(?:^|[,{\r\n])\s*(?:footprints|"footprints"|'footprints')\s*:\s*/m.exec(source);
  const start = property ? property.index + property[0].length : -1;
  if (start < 0 || source[start] !== '[')
    throw new FootprintLoadError('format', 'Footprint records are missing');
  let depth = 0,
    quote = '',
    escaped = false;
  for (let index = start; index < source.length; index++) {
    const char = source[index];
    if (quote) {
      if (escaped) escaped = false;
      else if (char === '\\') escaped = true;
      else if (char === quote) quote = '';
      continue;
    }
    if (char === '"' || char === "'") {
      quote = char;
      continue;
    }
    if (char === '[') depth++;
    if (char === ']' && --depth === 0) {
      try {
        return normalizeFootprints(JSON.parse(source.slice(start, index + 1)));
      } catch {
        throw new FootprintLoadError('format', 'Invalid footprint records');
      }
    }
  }
  throw new FootprintLoadError('format', 'Incomplete footprint records');
}
export async function fetchFootprints({ signal, timeoutMs = 8000 } = {}) {
  if (signal?.aborted) throw new DOMException('Aborted', 'AbortError');
  const controller = new AbortController();
  let timedOut = false;
  const abort = () => controller.abort();
  signal?.addEventListener('abort', abort, {
    once: true,
  });
  const timer = setTimeout(() => {
    timedOut = true;
    controller.abort();
  }, timeoutMs);
  try {
    // The plugin's public page uses its own read path, not FootprintFinder.listAll().
    // Parse its serialized records without evaluating any scripts or accessing private APIs.
    const response = await fetch(FOOTPRINT_PAGE, {
      credentials: 'same-origin',
      cache: 'no-store',
      headers: {
        Accept: 'text/html',
      },
      signal: controller.signal,
    });
    if (!response.ok)
      throw new FootprintLoadError(
        response.status === 404 ? 'missing' : 'http',
        'Footprint service unavailable',
      );
    return parseFootprintPage(await response.text());
  } catch (error) {
    if (signal?.aborted) throw new DOMException('Aborted', 'AbortError');
    if (timedOut) throw new FootprintLoadError('timeout', 'Footprint request timed out');
    if (error instanceof FootprintLoadError) throw error;
    throw new FootprintLoadError('network', 'Footprint request failed');
  } finally {
    clearTimeout(timer);
    signal?.removeEventListener('abort', abort);
  }
}
export function createUseFootprints(React) {
  return function useFootprints(enabled) {
    const [generation, setGeneration] = React.useState(0);
    const [state, setState] = React.useState({
      status: enabled ? 'loading' : 'ready',
      items: [],
      generation: 0,
    });
    React.useEffect(() => {
      if (!enabled) return;
      let disposed = false;
      const controller = new AbortController();
      setState({
        status: 'loading',
        items: [],
        generation,
      });
      Promise.resolve()
        .then(() =>
          fetchFootprints({
            signal: controller.signal,
          }),
        )
        .then((items) => {
          if (!disposed)
            setState({
              status: 'ready',
              items,
              generation,
            });
        })
        .catch((error) => {
          if (disposed || controller.signal.aborted) return;
          setState({
            status: error.code === 'missing' ? 'unavailable' : 'error',
            items: [],
            generation,
          });
        });
      return () => {
        disposed = true;
        controller.abort();
      };
    }, [enabled, generation]);
    const retry = React.useCallback(() => setGeneration((value) => value + 1), []);
    return {
      ...state,
      retry,
    };
  };
}
export function createFootprintMap(React, jsx, prepareFrame) {
  return function FootprintMap({ className = '', state }) {
    const ref = React.useRef(null);
    const [near, setNear] = React.useState(false);
    const [result, setResult] = React.useState({
      generation: -1,
      phase: 'loading',
    });
    const phase = result.generation === state.generation ? result.phase : 'loading';
    const finish = (next) =>
      setResult({
        generation: state.generation,
        phase: next,
      });
    React.useEffect(() => {
      if (typeof IntersectionObserver === 'undefined') {
        setNear(true);
        return;
      }
      const observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            setNear(true);
            observer.disconnect();
          }
        },
        {
          root: ref.current?.closest('.scroll') || null,
          rootMargin: '240px 0px',
        },
      );
      if (ref.current) observer.observe(ref.current);
      return () => observer.disconnect();
    }, []);
    React.useEffect(() => {
      if (!near || state.status !== 'ready' || phase !== 'loading') return;
      const timer = setTimeout(() => finish('error'), 15000);
      return () => clearTimeout(timer);
    }, [near, state.status, state.generation, phase]);
    const ready = state.status === 'ready' && phase === 'ready';
    const failed = state.status === 'error' || state.status === 'unavailable' || phase === 'error';
    const message =
      state.status === 'unavailable'
        ? '足迹暂未启用'
        : state.status === 'error'
          ? '足迹暂时无法加载，请稍后重试'
          : phase === 'error'
            ? '足迹地图暂时无法显示'
            : '正在加载生活足迹…';
    return jsx.jsxs('div', {
      ref,
      className: `serenity-footprint-module ${className}`.trim(),
      'data-footprint-status': state.status,
      children: [
        near && state.status === 'ready' && phase !== 'error'
          ? jsx.jsx(
              'iframe',
              {
                src: `${FOOTPRINT_PAGE}?serenity-embed=${state.generation}`,
                title: '生活足迹地图',
                className: 'serenity-footprint-frame',
                style: {
                  visibility: ready ? 'visible' : 'hidden',
                },
                onLoad: (event) => {
                  try {
                    const frame = event.currentTarget;
                    if (
                      frame.contentDocument?.body?.id !== 'footprint-page' ||
                      !Array.isArray(frame.contentWindow?.FOOTPRINT_CONFIG?.footprints)
                    )
                      throw new Error('Map unavailable');
                    prepareFrame?.(frame);
                    finish('ready');
                  } catch {
                    finish('error');
                  }
                },
                onError: () => finish('error'),
              },
              state.generation,
            )
          : null,
        !ready
          ? jsx.jsxs('div', {
              className: 'serenity-footprint-state',
              role: 'status',
              children: [
                jsx.jsx('span', {
                  className: 'serenity-footprint-icon',
                  'aria-hidden': true,
                  children: '🌿',
                }),
                jsx.jsx('p', {
                  children: message,
                }),
                failed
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
