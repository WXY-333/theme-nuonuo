// SPDX-License-Identifier: GPL-3.0-only
import { paginationState, pageControl, dataPageUrl } from './data-pager.js';
import { createImagePlaceholder } from './image-loading.js';
let closeCurrent = null;
export function closeGalleryImage() {
  closeCurrent?.();
}
export function openGalleryImage(photo) {
  closeGalleryImage();
  const previousFocus = document.activeElement;
  const overlay = document.createElement('div');
  overlay.className = 'gallery-lightbox';
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-modal', 'true');
  overlay.setAttribute('aria-label', photo.title || '查看大图');
  overlay.innerHTML =
    '<figure class="gallery-lightbox-panel"><header><strong></strong><button type="button" aria-label="关闭大图">×</button></header><div class="gallery-lightbox-stage"><p role="status">正在加载原图…</p><img alt=""></div><footer><span></span><a target="_blank" rel="noopener noreferrer">打开原图</a></footer></figure>';
  const image = overlay.querySelector('img'),
    status = overlay.querySelector('[role="status"]');
  const loading = createImagePlaceholder(status);
  loading.setVisible(true);
  const close = overlay.querySelector('header button'),
    link = overlay.querySelector('a');
  overlay.querySelector('strong').textContent = photo.title || '未命名影像';
  overlay.querySelector('footer span').textContent = photo.groupName || '';
  image.alt = photo.title || '';
  image.decoding = 'async';
  image.hidden = true;
  let url;
  try {
    url = new URL(photo.url, window.location.href);
    if (!/^https?:$/.test(url.protocol)) throw new Error();
  } catch {
    loading.message.textContent = '图片地址无效，请联系站长。';
  }
  const containers = [document.body, ...document.querySelectorAll('.theme .scroll')];
  const overflow = containers.map((element) => element.style.overflow);
  containers.forEach((element) => {
    element.style.overflow = 'hidden';
  });
  let closed = false;
  const finish = () => {
    if (closed) return;
    closed = true;
    clearTimeout(timeout);
    loading.destroy();
    overlay.remove();
    containers.forEach((element, index) => {
      element.style.overflow = overflow[index];
    });
    document.removeEventListener('keydown', keydown, true);
    window.removeEventListener('popstate', finish);
    image.onload = image.onerror = null;
    if (previousFocus?.isConnected)
      previousFocus.focus({
        preventScroll: true,
      });
    if (closeCurrent === finish) closeCurrent = null;
  };
  const keydown = (event) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      event.stopPropagation();
      finish();
    }
    if (event.key === 'Tab') {
      const first = close,
        last = link;
      if (
        !overlay.contains(document.activeElement) ||
        (event.shiftKey ? document.activeElement === first : document.activeElement === last)
      ) {
        event.preventDefault();
        (event.shiftKey ? last : first).focus();
      }
    }
  };
  const timeout = setTimeout(() => {
    if (!closed && image.hidden && url)
      loading.message.textContent = '原图加载较慢，可以点击「打开原图」查看。';
  }, 10000);
  image.onload = () => {
    if (!closed) {
      clearTimeout(timeout);
      image.hidden = false;
      status.hidden = true;
      loading.setVisible(false);
    }
  };
  image.onerror = () => {
    if (!closed) {
      clearTimeout(timeout);
      status.hidden = false;
      loading.message.textContent = '原图加载失败，请点击「打开原图」重试。';
    }
  };
  closeCurrent = finish;
  close.addEventListener('click', finish);
  overlay.addEventListener('click', (event) => {
    if (event.target === overlay) finish();
  });
  document.addEventListener('keydown', keydown, true);
  window.addEventListener('popstate', finish);
  document.body.append(overlay);
  close.focus({
    preventScroll: true,
  });
  if (url) {
    link.href = url.href;
    image.src = url.href;
  }
}
export const GALLERY_PAGE_SIZE = 12;
export function galleryPage(total, requestedPage) {
  const pages = Math.max(1, Math.ceil(total / GALLERY_PAGE_SIZE));
  const page = Math.min(pages - 1, Math.max(0, requestedPage));
  return {
    page,
    pages,
    start: page * GALLERY_PAGE_SIZE,
    end: Math.min(total, (page + 1) * GALLERY_PAGE_SIZE),
  };
}
export function createGalleryGrid(React, jsx) {
  return function GalleryGrid({ photos, Card, listing = null }) {
    const ref = React.useRef(null);
    const [requestedPage, setPage] = React.useState(0);
    const remote = listing ? paginationState(listing) : null;
    const current = remote
      ? {
          page: remote.page - 1,
          pages: remote.pages,
          start: 0,
          end: photos.length,
        }
      : galleryPage(photos.length, requestedPage);
    React.useEffect(() => () => closeGalleryImage(), []);
    const navigate = (next) => {
      closeGalleryImage();
      setPage(next);
      const grid = ref.current,
        root = grid?.closest('.scroll');
      if (grid && root) {
        const header = document.querySelector('.header');
        const offset = header
          ? Math.max(
              20,
              header.getBoundingClientRect().bottom - root.getBoundingClientRect().top + 20,
            )
          : 120;
        root.scrollTop = Math.max(
          0,
          root.scrollTop +
            grid.getBoundingClientRect().top -
            root.getBoundingClientRect().top -
            offset,
        );
      }
    };
    const pagination = (position) =>
      jsx.jsxs('nav', {
        className: 'gallery-pagination',
        'aria-label':
          position === 'top' ? '\u56fe\u5e93\u5206\u9875' : '\u56fe\u5e93\u5e95\u90e8\u5206\u9875',
        children: [
          jsx.jsx('span', {
            children: remote
              ? `共 ${remote.total} 张，本页 ${photos.length} 张`
              : `共 ${photos.length} 张，每页 ${GALLERY_PAGE_SIZE} 张`,
          }),
          pageControl(jsx, {
            href: remote && current.page > 0 ? dataPageUrl(remote.page - 1) : undefined,
            disabled: current.page === 0,
            onClick: remote ? undefined : () => navigate(current.page - 1),
            children: '上一页',
          }),
          jsx.jsx('strong', {
            'aria-live': 'polite',
            children: `${current.page + 1} / ${current.pages}`,
          }),
          pageControl(jsx, {
            href:
              remote && current.page < current.pages - 1 ? dataPageUrl(remote.page + 1) : undefined,
            disabled: current.page >= current.pages - 1,
            onClick: remote ? undefined : () => navigate(current.page + 1),
            children: '下一页',
          }),
        ],
      });
    return jsx.jsxs('div', {
      ref,
      className: 'gallery-paged',
      children: [
        pagination('top'),
        jsx.jsx('div', {
          className: 'gallery-page-grid',
          children: photos.slice(current.start, current.end).map((photo, index) =>
            jsx.jsx(
              Card,
              {
                photo,
                index: current.start + index,
                openPhoto: openGalleryImage,
              },
              photo.id,
            ),
          ),
        }),
        pagination('bottom'),
      ],
    });
  };
}
