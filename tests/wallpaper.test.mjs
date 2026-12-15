import test from 'node:test';
import assert from 'node:assert/strict';
import { wallpaperImageProps, selectWallpaper } from '../src/features/wallpaper.js';
globalThis.location = { origin: 'https://blog.test' };
test('built-in wallpaper and legacy aliases receive responsive candidates', () => {
  for (const src of [
    '/themes/theme-nuonuo/assets/default-wallpaper.webp',
    '/themes/theme-nuonuo/assets/default-wallpaper.png?v=1',
    'https://blog.test/themes/theme-nuonuo/assets/default-wallpaper.webp',
  ]) {
    const props = wallpaperImageProps(src);
    assert.match(props.srcSet, /-960.webp 960w/);
    assert.match(props.srcSet, /-1280.webp 1280w/);
    assert.match(props.srcSet, /wallpaper.webp 1920w/);
    assert.equal(props.sizes, '100vw');
  }
});
test('custom images are never replaced by built-in responsive candidates', () => {
  for (const src of [
    '/upload/image.webp',
    'https://cdn.test/themes/theme-nuonuo/assets/default-wallpaper.webp',
  ]) {
    assert.deepEqual(wallpaperImageProps(src), { src });
  }
});
test('independent mobile fallback and custom video precedence are preserved', () => {
  const config = {
    pcImage: '/upload/background.mp4',
    pcUrl: '/upload/fallback.webp',
    mobileUrl: '/upload/mobile.webp',
  };
  assert.deepEqual(selectWallpaper(config), {
    type: 'video',
    src: config.pcImage,
    fallback: config.pcUrl,
  });
  assert.equal(selectWallpaper(config, true).src, config.mobileUrl);
  assert.match(selectWallpaper({ pcImage: config.pcImage }, true).src, /default-wallpaper.webp$/);
});
