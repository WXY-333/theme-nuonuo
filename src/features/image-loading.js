// SPDX-License-Identifier: GPL-3.0-only
export const DEFAULT_IMAGE_LOADER = '/themes/theme-nuonuo/assets/cat-loading.webp';
const queue = [];
let active = 0,
  scheduled = false;
function pump() {
  scheduled = false;
  queue.sort((a, b) =>
    a.node.compareDocumentPosition(b.node) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1,
  );
  while (active < 6 && queue.length) {
    const job = queue.shift();
    if (job.finished || !job.node.isConnected) {
      job.finished = true;
      continue;
    }
    job.running = true;
    active++;
    try {
      job.stop = job.start(job.finish);
    } catch {
      job.finish();
    }
  }
}
function enqueue(node, start) {
  const job = {
    node,
    start,
    running: false,
    finished: false,
  };
  job.finish = () => {
    if (job.finished) return;
    job.finished = true;
    if (job.running) active--;
    schedule();
  };
  const schedule = () => {
    if (!scheduled) {
      scheduled = true;
      queueMicrotask(pump);
    }
  };
  queue.push(job);
  schedule();
  return () => {
    if (!job.finished) job.stop?.();
    job.finish();
    const index = queue.indexOf(job);
    if (index !== -1) queue.splice(index, 1);
  };
}
function loadingUrl() {
  if (window.__SERENITY_HALO__?.theme?.imageLoadingEnabled !== true) return '';
  const configured = window.__SERENITY_HALO__?.theme?.imageLoadingUrl;
  try {
    const url = new URL(
      typeof configured === 'string' && configured.trim()
        ? configured
            .trim()
            .replace(
              /^(\/themes\/theme-nuonuo\/assets\/)cat-loading\.gif(?:\?.*)?$/,
              '$1cat-loading.webp',
            )
        : DEFAULT_IMAGE_LOADER,
      location.href,
    );
    if (/^https?:$/.test(url.protocol)) return url.href;
  } catch {}
  return new URL(DEFAULT_IMAGE_LOADER, location.href).href;
}
export function createImagePlaceholder(container) {
  container.classList.add('serenity-image-placeholder');
  const gif = document.createElement('img');
  gif.className = 'serenity-loading-gif';
  gif.alt = '';
  gif.setAttribute('aria-hidden', 'true');
  gif.decoding = 'async';
  const message = document.createElement('span');
  message.className = 'serenity-loading-message';
  message.textContent = '图片加载中';
  const retry = document.createElement('button');
  retry.type = 'button';
  retry.className = 'serenity-image-retry';
  retry.textContent = '重新加载';
  retry.hidden = true;
  container.setAttribute('role', 'status');
  container.replaceChildren(gif, message, retry);
  const fallback = new URL(DEFAULT_IMAGE_LOADER, location.href).href;
  let failed = false,
    visible = false;
  gif.onerror = () => {
    if (!visible) return;
    if (gif.src !== fallback) gif.src = fallback;
    else {
      failed = true;
      gif.removeAttribute('src');
    }
  };
  return {
    message,
    retry,
    setVisible(value) {
      visible = value;
      const url = visible ? loadingUrl() : '';
      if (url && !failed && !gif.hasAttribute('src')) gif.src = url;
      else if (!visible) gif.removeAttribute('src');
    },
    destroy() {
      gif.onerror = null;
      gif.removeAttribute('src');
    },
  };
}
export function mountLoadingImage(
  frame,
  image,
  { src, srcSet, sources = [], resolve, eager = true } = {},
) {
  if (!frame || !image || !src) return () => {};
  const placeholder =
    frame.querySelector(':scope > .serenity-image-placeholder') ||
    frame.appendChild(document.createElement('span'));
  const ui = createImagePlaceholder(placeholder);
  let disposed = false,
    near = false,
    cancel = null,
    releaseSource = null,
    timeout = null,
    detach = null;
  let responsiveFailed = false;
  let state = 'loading',
    assigned = '';
  const show = (value) => {
    state = value;
    frame.dataset.imageState = value;
    image.setAttribute('aria-busy', String(value === 'loading'));
    ui.retry.hidden = value !== 'error';
    ui.message.textContent = value === 'error' ? '图片加载失败' : '图片加载中';
    ui.setVisible(near && value !== 'ready');
  };
  const start = (done) => {
    if (disposed) {
      done();
      return;
    }
    const clear = () => {
      clearTimeout(timeout);
      image.removeEventListener('load', loaded);
      image.removeEventListener('error', error);
    };
    const loaded = () => {
      if (disposed) return;
      clear();
      show('ready');
      done();
    };
    const error = () => {
      if (disposed) return;
      if (!responsiveFailed && (srcSet || sources.length)) {
        responsiveFailed = true;
        image.removeAttribute('srcset');
        for (const source of sources) source.node.removeAttribute('srcset');
        assign(src);
        return;
      }
      if (assigned && assigned !== src) {
        assign(src);
        return;
      }
      clear();
      show('error');
      done();
    };
    const assign = (value) => {
      if (disposed) return;
      assigned = value || src;
      if (assigned === src && !responsiveFailed) {
        for (const source of sources) source.node.setAttribute('srcset', source.srcset);
        if (srcSet) image.setAttribute('srcset', srcSet);
      }
      image.loading = 'eager';
      image.decoding = 'async';
      image.src = assigned;
      if (image.complete && image.naturalWidth) loaded();
    };
    detach = clear;
    image.addEventListener('load', loaded);
    image.addEventListener('error', error);
    timeout = setTimeout(() => {
      clear();
      show('error');
      done();
    }, 30000);
    if (resolve) releaseSource = resolve(src, (value) => assign(value || src));
    else assign(src);
    return clear;
  };
  const begin = () => {
    if (!disposed && !cancel) cancel = enqueue(frame, start);
  };
  const retry = (event) => {
    event.preventDefault();
    event.stopPropagation();
    cancel?.();
    detach?.();
    releaseSource?.();
    releaseSource = null;
    cancel = null;
    image.removeAttribute('src');
    image.removeAttribute('srcset');
    for (const source of sources) source.node.removeAttribute('srcset');
    responsiveFailed = false;
    show('loading');
    begin();
  };
  ui.retry.addEventListener('click', retry);
  show('loading');
  const observer =
    eager || typeof IntersectionObserver === 'undefined'
      ? null
      : new IntersectionObserver(
          (entries) => {
            for (const entry of entries) {
              near = entry.isIntersecting;
              ui.setVisible(near && state !== 'ready');
              if (near) begin();
            }
          },
          {
            root: frame.closest('.scroll') || null,
            rootMargin: '160px 0px',
          },
        );
  if (observer) observer.observe(frame);
  else {
    near = true;
    show('loading');
    begin();
  }
  return () => {
    disposed = true;
    observer?.disconnect();
    cancel?.();
    detach?.();
    releaseSource?.();
    clearTimeout(timeout);
    ui.retry.removeEventListener('click', retry);
    ui.destroy();
    frame.dataset.imageState = 'loading';
    image.removeAttribute('src');
    image.removeAttribute('srcset');
    for (const source of sources) source.node.removeAttribute('srcset');
  };
}
export function createLoadingImage(React, jsx, options = {}) {
  return function LoadingImage({ src, srcSet, sizes, className, ...props }) {
    const ref = React.useRef(null);
    React.useEffect(
      () =>
        mountLoadingImage(ref.current, ref.current?.querySelector('[data-serenity-image]'), {
          src,
          srcSet,
          ...options,
        }),
      [src, srcSet],
    );
    return jsx.jsxs('span', {
      ref,
      className: 'serenity-image-frame',
      children: [
        jsx.jsx('img', {
          ...props,
          sizes,
          className,
          'data-serenity-image': true,
          'data-serenity-src': src,
        }),
        jsx.jsx('span', {
          className: 'serenity-image-placeholder',
        }),
      ],
    });
  };
}
