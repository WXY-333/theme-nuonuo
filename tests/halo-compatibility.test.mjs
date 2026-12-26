import test from 'node:test';
import assert from 'node:assert/strict';
import { Window } from 'happy-dom';
import { contentLanguage, siteLogoUrl, withContentLanguage } from '../src/runtime/site.js';
import { fetchHaloPage } from '../src/runtime/navigation.js';

test('site logos follow the selected appearance and retain fallbacks for missing logos', () => {
  assert.equal(siteLogoUrl({ logo: '/light.svg', darkLogo: '/dark.svg' }), '/light.svg');
  assert.equal(siteLogoUrl({ logo: '/light.svg', darkLogo: '/dark.svg' }, true), '/dark.svg');
  assert.equal(siteLogoUrl({ logo: '/light.svg', darkLogo: '  ' }, true), '/light.svg');
  assert.equal(siteLogoUrl({ darkLogo: '/dark.svg' }), '/dark.svg');
  assert.equal(siteLogoUrl(null, true), '');
});

test('same-origin page reads retain the resolved content language, explicit choices and anchors', async () => {
  const previousWindow = globalThis.window;
  const previousParser = globalThis.DOMParser;
  const previousFetch = globalThis.fetch;
  const browser = new Window({ url: 'https://example.test/?language=en' });
  browser.__SERENITY_HALO__ = { site: { language: 'en' } };
  globalThis.window = browser;
  globalThis.DOMParser = browser.DOMParser;
  try {
    assert.equal(contentLanguage(), 'en');
    assert.equal(withContentLanguage('/about?page=2#details'), '/about?page=2&language=en#details');
    assert.equal(withContentLanguage('/about?language=ja'), '/about?language=ja');
    assert.equal(withContentLanguage('https://external.test/about'), 'https://external.test/about');
    const calls = [];
    globalThis.fetch = async (input) => {
      calls.push(String(input));
      return {
        status: 200,
        url: String(input),
        text: async () =>
          '<title>Translated page</title><script>window.__SERENITY_HALO__ = {site:{language:"en"},route:"about"};</script>',
      };
    };
    const page = await fetchHaloPage('/about');
    assert.equal(new URL(calls[0]).searchParams.get('language'), 'en');
    assert.equal(page.bootstrap.site.language, 'en');
    assert.equal(page.url.searchParams.get('language'), 'en');
    await assert.rejects(fetchHaloPage('https://external.test/about'), /same-origin/);
    assert.equal(calls.length, 1);
  } finally {
    globalThis.window = previousWindow;
    globalThis.DOMParser = previousParser;
    globalThis.fetch = previousFetch;
    await browser.happyDOM.close();
  }
});
