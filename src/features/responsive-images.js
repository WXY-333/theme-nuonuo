// SPDX-License-Identifier: GPL-3.0-only
export const CARD_IMAGE_SIZES = '(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw';
// Limit automatic processing to local Halo attachments. External providers and
// animated/vector images keep their supplied URLs and rendering behavior.
export function responsiveImageProps(source, sizes = CARD_IMAGE_SIZES) {
  const props = { src: source };
  try {
    const origin = globalThis.location?.origin || globalThis.window?.location?.origin;
    if (!origin || !source) return props;
    const url = new URL(source, origin);
    if (
      url.origin !== origin ||
      !url.pathname.startsWith('/upload/') ||
      url.pathname.startsWith('/upload/thumbnails/') ||
      url.search ||
      url.hash ||
      !/\.(png|jpe?g|webp|avif)$/i.test(url.pathname)
    )
      return props;
    const uri = encodeURIComponent(url.pathname);
    props.srcSet = [
      ['s', 400],
      ['m', 800],
      ['l', 1200],
      ['xl', 1600],
    ]
      .map(
        ([size, width]) =>
          `/apis/api.storage.halo.run/v1alpha1/thumbnails/-/via-uri?uri=${uri}&size=${size} ${width}w`,
      )
      .join(', ');
    props.sizes = sizes;
  } catch {}
  return props;
}
export function fallbackOriginalImage(event) {
  const image = event.currentTarget;
  if (image.hasAttribute('srcset')) {
    image.removeAttribute('srcset');
    image.removeAttribute('sizes');
  }
}
