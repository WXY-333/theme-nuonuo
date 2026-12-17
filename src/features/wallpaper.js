// SPDX-License-Identifier: GPL-3.0-only
import { themeAssetUrl } from './theme-assets.js';
export function wallpaperAppearance(config = {}, inner = false) {
  const number = (key, fallback, max) => {
    const raw = config[key];
    if (raw === null || raw === undefined || raw === '') return fallback;
    const value = Number(raw);
    return Number.isFinite(value) ? Math.min(max, Math.max(0, value)) : fallback;
  };
  return {
    '--wallpaper-opacity': number('opacity', 100, 100) / 100,
    '--wallpaper-blur': `${number('blur', 0, 20)}px`,
    '--wallpaper-shade': number('shade', 100, 100) / 100,
    '--wallpaper-outer-opacity': number('outerOpacity', 88, 100) / 100,
    '--wallpaper-outer-dark-opacity': (number('outerOpacity', 88, 100) / 88) * 0.78,
    '--wallpaper-outer-blur': `${number('outerBlur', 17, 30)}px`,
    '--wallpaper-outer-dark-blur': `${number('outerBlur', 17, 30) + 1}px`,
    ...(inner ? { opacity: number('opacity', 100, 100) / 100 } : {}),
  };
}
// Only built-in images receive responsive candidates; custom URLs remain untouched.
export function wallpaperImageProps(value) {
  const src = themeAssetUrl(value);
  const origin = globalThis.location?.origin || 'https://halo.invalid';
  try {
    const url = new URL(src, origin);
    if (
      url.origin === origin &&
      url.pathname === '/themes/theme-nuonuo/assets/default-wallpaper.webp'
    ) {
      const prefix = '/themes/theme-nuonuo/assets/default-wallpaper';
      return {
        src,
        srcSet: `${prefix}-960.webp 960w, ${prefix}-1280.webp 1280w, ${prefix}.webp 1920w`,
        sizes: '100vw',
      };
    }
  } catch {}
  return { src };
}
export function selectWallpaper(config = {}, mobile = false) {
  const clean = (value) => (typeof value === 'string' ? value.trim() : '');
  const selected = mobile
    ? clean(config.mobileImage !== undefined ? config.mobileImage : config.mobileVideo)
    : clean(config.pcImage !== undefined ? config.pcImage : config.pcVideo);
  const attachment = themeAssetUrl(selected);
  const api = themeAssetUrl(
    clean(mobile ? config.mobileUrl : config.pcUrl) ||
      '/themes/theme-nuonuo/assets/default-wallpaper.webp',
  );
  if (!attachment)
    return {
      type: 'image',
      src: api,
      fallback: api,
    };
  let pathname = attachment.split(/[?#]/)[0];
  try {
    pathname = decodeURIComponent(new URL(attachment, 'https://halo.invalid').pathname);
  } catch {}
  return {
    type: /\.(mp4|webm)$/i.test(pathname) ? 'video' : 'image',
    src: attachment,
    fallback: api,
  };
}
export function createWallpaper(React, jsx) {
  return function Wallpaper({ config, inner = false }) {
    const [mobile, setMobile] = React.useState(
      () => window.matchMedia('(max-width: 620px)').matches,
    );
    const [failed, setFailed] = React.useState(false);
    const videoRef = React.useRef(null);
    const media = selectWallpaper(config, mobile);
    React.useEffect(() => {
      const query = window.matchMedia('(max-width: 620px)'),
        update = () => setMobile(query.matches);
      query.addEventListener('change', update);
      update();
      return () => query.removeEventListener('change', update);
    }, []);
    React.useEffect(() => setFailed(false), [media.src]);
    React.useEffect(() => {
      const video = videoRef.current;
      if (!video) return;
      const update = () => {
        if (document.hidden) video.pause();
        else video.play().catch(() => {});
      };
      document.addEventListener('visibilitychange', update);
      update();
      return () => {
        document.removeEventListener('visibilitychange', update);
        video.pause();
      };
    }, [media.src, media.type, inner, failed]);
    const video = inner && media.type === 'video' && !failed;
    const image = media.type === 'image' && !failed ? media.src : media.fallback;
    return jsx.jsx('div', {
      className: `frame-wallpaper${inner ? ' frame-wallpaper-inner' : ''}`,
      'aria-hidden': true,
      style: {
        ...wallpaperAppearance(config, inner),
        backgroundImage: 'none',
      },
      children: video
        ? jsx.jsx('video', {
            key: media.src,
            ref: videoRef,
            className: 'wallpaper-media',
            src: media.src,
            autoPlay: true,
            muted: true,
            loop: true,
            playsInline: true,
            preload: 'metadata',
            tabIndex: -1,
            onError: () => setFailed(true),
          })
        : image
          ? jsx.jsx('img', {
              key: image,
              className: 'wallpaper-media',
              ...wallpaperImageProps(image),
              alt: '',
              decoding: 'async',
              onError: (event) => {
                if (image !== media.fallback) setFailed(true);
                else event.currentTarget.hidden = true;
              },
            })
          : null,
    });
  };
}
