import test from 'node:test';
import assert from 'node:assert/strict';
import { responsiveImageProps } from '../src/features/responsive-images.js';
globalThis.location = { origin: 'https://blog.test' };
test('local attachments use official API with encoded URI and standard size names', () => {
  const props = responsiveImageProps('/upload/a%20b.png', '500px');
  assert.equal(props.src, '/upload/a%20b.png');
  assert.equal(props.sizes, '500px');
  assert.ok(props.srcSet.includes('uri=%2Fupload%2Fa%2520b.png&size=s 400w'));
  assert.ok(props.srcSet.includes('size=xl 1600w'));
});
test('external, animated, built-in, processed and signed URLs remain untouched', () => {
  for (const src of [
    'https://cdn.test/upload/a.png',
    '/upload/a.gif',
    '/upload/a.svg',
    '/upload/a.png?token=secret',
    '/upload/thumbnails/2026/w800/a.png',
    '/themes/theme-nuonuo/assets/default-wallpaper.webp',
  ])
    assert.deepEqual(responsiveImageProps(src), { src });
});

test('article originals and publisher responsive sources are preserved', async () => {
  const { Window } = await import('happy-dom');
  const win = new Window({ url: 'https://blog.test/' });
  globalThis.DOMParser = win.DOMParser;
  globalThis.window = { location: { href: 'https://blog.test/post', origin: 'https://blog.test' } };
  const { prepareArticleImages } = await import('../src/features/article-images.js');
  const markup = prepareArticleImages(
    '<img src="/upload/photo.png"><img src="/upload/custom.png" srcset="/custom-small.png 400w" sizes="300px">',
  );
  const doc = new DOMParser().parseFromString(markup, 'text/html');
  const images = doc.querySelectorAll('img');
  assert.equal(images[0].dataset.articleOriginal, '/upload/photo.png');
  assert.match(images[0].dataset.serenitySrcset, /size=m 800w/);
  assert.equal(images[1].dataset.serenitySrcset, '/custom-small.png 400w');
  assert.equal(images[1].getAttribute('sizes'), '300px');
});
