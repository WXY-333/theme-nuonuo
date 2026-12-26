// SPDX-License-Identifier: GPL-3.0-only
import { contentLanguage, withContentLanguage } from '../runtime/site.js';
// Bounded public queries, shared only in memory for this browser tab.
const cache = new Map();
const pending = new Map();
const TTL = 60000;
const MAX_ENTRIES = 24;
const endpoint = '/apis/api.content.halo.run/v1alpha1/posts';
const integer = (value, fallback, maximum) =>
  Math.min(maximum, Math.max(1, Math.floor(Number(value) || fallback)));
export function postQuery({
  page = 1,
  size = 12,
  categoryName = '',
  month,
  year,
  language = contentLanguage(),
} = {}) {
  const params = new URLSearchParams({
    page: String(integer(page, 1, 100000)),
    size: String(integer(size, 12, 100)),
  });
  const fields = ['status.hideFromList!=true'];
  if (categoryName) fields.push(`spec.categories=${categoryName}`);
  params.set('fieldSelector', fields.join(','));
  params.append('sort', 'spec.pinned,desc');
  params.append('sort', 'spec.pinnedPriority,desc');
  params.append('sort', 'spec.publishTime,desc');
  params.append('sort', 'metadata.name,asc');
  if (year && month)
    params.set(
      'labelSelector',
      `content.halo.run/archive-year=${year},content.halo.run/archive-month=${String(month).padStart(2, '0')}`,
    );
  return withContentLanguage(`${endpoint}?${params}`, language);
}
export function postNavigationQuery(name, language = contentLanguage()) {
  return withContentLanguage(`${endpoint}/${encodeURIComponent(name)}/navigation`, language);
}
export function normalizePostPage(data, maximum = 100) {
  const size = integer(data?.size, 12, maximum),
    page = integer(data?.page, 1, 100000);
  const total = Math.max(0, Number(data?.total) || 0);
  // Listing APIs return summaries; never retain article bodies in the page cache.
  const items = (Array.isArray(data?.items) ? data.items : [])
    .slice(0, size)
    .map(({ content, ...summary }) => summary);
  return {
    items,
    page,
    size,
    total,
    totalPages: Math.ceil(total / size),
    hasPrevious: page > 1,
    hasNext: page * size < total,
  };
}
function remember(key, value) {
  cache.delete(key);
  cache.set(key, {
    value,
    expires: Date.now() + TTL,
  });
  while (cache.size > MAX_ENTRIES) cache.delete(cache.keys().next().value);
  return value;
}
function subscribe(task, signal) {
  if (!signal) return task;
  if (signal.aborted) return Promise.reject(new DOMException('Aborted', 'AbortError'));
  return new Promise((resolve, reject) => {
    const abort = () => {
      cleanup();
      reject(new DOMException('Aborted', 'AbortError'));
    };
    const cleanup = () => signal.removeEventListener('abort', abort);
    signal.addEventListener('abort', abort, {
      once: true,
    });
    task.then(
      (value) => {
        cleanup();
        resolve(value);
      },
      (error) => {
        cleanup();
        reject(error);
      },
    );
  });
}
async function request(key, transform) {
  const controller = new AbortController(),
    timer = setTimeout(() => controller.abort(), 10000);
  try {
    const response = await fetch(key, {
      signal: controller.signal,
      credentials: 'same-origin',
      headers: {
        Accept: 'application/json',
      },
    });
    if (!response.ok || !response.headers.get('content-type')?.includes('application/json'))
      throw new Error(`Post request failed (${response.status})`);
    return remember(key, transform(await response.json()));
  } finally {
    clearTimeout(timer);
  }
}
function query(key, transform, signal) {
  if (signal?.aborted) return Promise.reject(new DOMException('Aborted', 'AbortError'));
  const hit = cache.get(key);
  if (hit?.expires > Date.now()) return subscribe(Promise.resolve(hit.value), signal);
  if (!pending.has(key)) {
    const task = request(key, transform).finally(() => pending.delete(key));
    pending.set(key, task);
  }
  return subscribe(pending.get(key), signal);
}
export function fetchPostPage(options = {}, { signal } = {}) {
  return query(postQuery(options), normalizePostPage, signal);
}
export function createUsePostPage(React) {
  return function usePostPage(options, { enabled = true, initial = null } = {}) {
    const key = postQuery(options);
    const initialKey = React.useRef(key);
    const [retry, setRetry] = React.useState(0);
    const [state, setState] = React.useState(() => ({
      key,
      data: initial ? normalizePostPage(initial) : null,
      status: initial ? 'ready' : 'loading',
    }));
    React.useEffect(() => {
      if (!enabled) return;
      if (
        !retry &&
        key === initialKey.current &&
        initial &&
        initial.page === options.page &&
        initial.size === options.size &&
        !options.categoryName &&
        !options.month
      ) {
        const data = remember(key, normalizePostPage(initial));
        setState({
          key,
          data,
          status: 'ready',
        });
        return;
      }
      const controller = new AbortController();
      setState((previous) => ({
        key,
        data: previous.key === key ? previous.data : null,
        status: 'loading',
      }));
      fetchPostPage(options, {
        signal: controller.signal,
      })
        .then((data) => {
          if (!controller.signal.aborted)
            setState({
              key,
              data,
              status: 'ready',
            });
        })
        .catch((error) => {
          if (!controller.signal.aborted)
            setState({
              key,
              data: null,
              status: 'error',
            });
        });
      return () => controller.abort();
    }, [key, enabled, retry]);
    return {
      ...(state.key === key
        ? state
        : {
            data: null,
            status: 'loading',
          }),
      retry: () => setRetry((value) => value + 1),
    };
  };
}
export function createUsePostNavigation(React) {
  return function usePostNavigation(name, enabled = true) {
    const key = postNavigationQuery(name);
    const [state, setState] = React.useState({
      key: '',
      previous: null,
      next: null,
    });
    React.useEffect(() => {
      if (!name || !enabled) return;
      const controller = new AbortController();
      const summary = (post) => {
        if (!post) return null;
        const { content, ...value } = post;
        return value;
      };
      query(
        key,
        (data) => ({
          key,
          previous: summary(data.previous),
          next: summary(data.next),
        }),
        controller.signal,
      )
        .then((data) => {
          if (!controller.signal.aborted) setState(data);
        })
        .catch(() => {});
      return () => controller.abort();
    }, [key, enabled]);
    return enabled && state.key === key
      ? state
      : {
          previous: null,
          next: null,
        };
  };
}
export function photoGroupsFor(page) {
  const groups = new Map();
  for (const photo of page?.items || []) {
    const name = photo.spec?.groupName || 'ungrouped';
    if (!groups.has(name))
      groups.set(name, {
        metadata: {
          name,
        },
        spec: {
          displayName: name === 'ungrouped' ? '未分组' : name,
        },
        photos: [],
      });
    groups.get(name).photos.push(photo);
  }
  return [...groups.values()];
}
