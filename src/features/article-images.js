import { responsiveImageProps } from './responsive-images.js';
// SPDX-License-Identifier: GPL-3.0-only
import { openGalleryImage } from './gallery-viewer.js';
import { mountLoadingImage } from './image-loading.js';
export function prepareArticleImages(markup) {
  if (!markup) return markup;
  const doc = new DOMParser().parseFromString(markup, 'text/html');
  for (const image of doc.querySelectorAll('img')) {
    const source =
      image.getAttribute('src') ||
      image.getAttribute('data-src') ||
      image.getAttribute('data-original');
    if (!source) continue;
    // Keep the publisher's real URL and responsive sources intact.
    if (!image.getAttribute('src')) image.setAttribute('src', source);
    if (
      !image.hasAttribute('srcset') &&
      !image.closest('picture')?.querySelector('source[srcset]')
    ) {
      const responsive = responsiveImageProps(source, '(max-width: 768px) 100vw, 900px');
      if (responsive.srcSet) {
        image.setAttribute('srcset', responsive.srcSet);
        if (!image.hasAttribute('sizes')) image.setAttribute('sizes', responsive.sizes);
      }
    }
    image.loading = 'eager';
    image.decoding = 'async';
    image.classList.remove('article-deferred-image');
    try {
      if (/^https?:$/.test(new URL(source, window.location.href).protocol))
        image.dataset.articleOriginal = source;
    } catch {}
    if (
      image.hasAttribute('width') &&
      Number(image.getAttribute('width')) > 0 &&
      Number(image.getAttribute('width')) < 64
    )
      continue;
    image.dataset.serenityImage = 'true';
    image.dataset.serenitySrc = source;
    image.removeAttribute('src');
    if (image.hasAttribute('srcset')) {
      image.dataset.serenitySrcset = image.getAttribute('srcset');
      image.removeAttribute('srcset');
    }
    const target = image.parentElement?.tagName === 'PICTURE' ? image.parentElement : image;
    for (const responsive of target.querySelectorAll('source[srcset]')) {
      responsive.dataset.serenitySrcset = responsive.getAttribute('srcset');
      responsive.removeAttribute('srcset');
    }
    const frame = doc.createElement('span');
    frame.className = 'serenity-image-frame serenity-article-image';
    target.replaceWith(frame);
    frame.append(target);
    const placeholder = doc.createElement('span');
    placeholder.className = 'serenity-image-placeholder';
    frame.append(placeholder);
  }
  return doc.body.innerHTML;
}
export function attachArticleImages(container) {
  if (!container) return;
  const cleanups = [...container.querySelectorAll('.serenity-article-image')].map((frame) => {
    const image = frame.querySelector('img[data-serenity-image]');
    const sources = [...frame.querySelectorAll('source[data-serenity-srcset]')].map((node) => ({
      node,
      srcset: node.dataset.serenitySrcset,
    }));
    return mountLoadingImage(frame, image, {
      src: image?.dataset.serenitySrc,
      srcSet: image?.dataset.serenitySrcset,
      sources,
    });
  });
  const preview = (event) => {
    if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey)
      return;
    const image = event.target.closest?.('img[data-article-original]');
    if (!image || !container.contains(image)) return;
    const anchor = image.closest('a');
    if (anchor) {
      try {
        if (
          new URL(anchor.href, location.href).href !==
          new URL(image.dataset.articleOriginal, location.href).href
        )
          return;
      } catch {
        return;
      }
    }
    event.preventDefault();
    event.stopPropagation();
    openGalleryImage({
      url: image.dataset.articleOriginal,
      title: image.alt || '文章图片',
    });
  };
  container.addEventListener('click', preview, true);
  return () => {
    container.removeEventListener('click', preview, true);
    cleanups.forEach((cleanup) => cleanup());
  };
}
