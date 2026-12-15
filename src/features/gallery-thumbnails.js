// SPDX-License-Identifier: GPL-3.0-only
import { createLoadingImage } from './image-loading.js';
import { responsiveImageProps } from './responsive-images.js';
// Download server thumbnails directly, without downloading/re-encoding originals.
export function createGalleryThumbnail(React, jsx) {
  const Image = createLoadingImage(React, jsx);
  return function GalleryThumbnail({ src, sizes, ...props }) {
    return jsx.jsx(Image, { ...props, ...responsiveImageProps(src, sizes) });
  };
}
