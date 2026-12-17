import test from 'node:test';
import assert from 'node:assert/strict';
import { wallpaperImageProps, selectWallpaper, wallpaperAppearance } from '../src/features/wallpaper.js';

test('wallpaper controls preserve defaults and accept zero and numeric strings', () => {
  const defaults = wallpaperAppearance();
  assert.equal(defaults['--wallpaper-opacity'], 1);
  assert.equal(defaults['--wallpaper-blur'], '0px');
  assert.equal(defaults['--wallpaper-shade'], 1);
  assert.equal(defaults['--wallpaper-outer-opacity'], 0.88);
  assert.equal(defaults['--wallpaper-outer-dark-opacity'], 0.78);
  assert.equal(defaults['--wallpaper-outer-blur'], '17px');
  const custom = wallpaperAppearance({ opacity: '0', blur: '8', shade: 0, outerOpacity: '50', outerBlur: 0 }, true);
  assert.equal(custom.opacity, 0);
  assert.equal(custom['--wallpaper-shade'], 0);
  assert.equal(custom['--wallpaper-blur'], '8px');
  assert.equal(custom['--wallpaper-outer-opacity'], 0.5);
  assert.equal(custom['--wallpaper-outer-blur'], '0px');
  assert.equal(wallpaperAppearance({ opacity: 999 })['--wallpaper-opacity'], 1);
  assert.equal(wallpaperAppearance({ blur: 'invalid' })['--wallpaper-blur'], '0px');
});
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
