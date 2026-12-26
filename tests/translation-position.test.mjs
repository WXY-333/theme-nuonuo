import test from 'node:test';
import assert from 'node:assert/strict';
import {
  saveTranslationPosition,
  restoreTranslationPosition,
} from '../src/runtime/translation-position.js';

function fixture() {
  const storage = new Map(),
    timers = new Map(),
    events = new Map();
  let next = 0;
  const main = { scrollTop: 620, scrollLeft: 12, style: { scrollBehavior: 'smooth' } };
  const article = { scrollTop: 830, scrollLeft: 0, style: { scrollBehavior: '' } };
  const browser = {
    location: { href: 'https://example.test/moments?page=2#item' },
    scrollY: 40,
    scrollX: 2,
    sessionStorage: {
      setItem: (key, value) => storage.set(key, value),
      getItem: (key) => storage.get(key),
      removeItem: (key) => storage.delete(key),
    },
    document: { querySelector: (selector) => (selector === '.theme main.scroll' ? main : article) },
    scrollTo: ({ top, left }) => {
      browser.scrollY = top;
      browser.scrollX = left;
    },
    setTimeout: (fn) => {
      timers.set(++next, fn);
      return next;
    },
    clearTimeout: (id) => timers.delete(id),
    addEventListener: (event, fn) => events.set(event, fn),
    removeEventListener: (event) => events.delete(event),
  };
  const tick = () => {
    const queued = [...timers.values()];
    timers.clear();
    queued.forEach((fn) => fn());
  };
  return { browser, storage, timers, events, main, article, tick };
}

test('translation reload restores main, article and window positions once without changing URL', () => {
  const f = fixture();
  saveTranslationPosition(f.browser);
  f.main.scrollTop = f.article.scrollTop = f.browser.scrollY = 0;
  restoreTranslationPosition(f.browser);
  assert.equal(f.storage.size, 0);
  f.tick();
  assert.equal(f.main.scrollTop, 620);
  assert.equal(f.main.scrollLeft, 12);
  assert.equal(f.article.scrollTop, 830);
  assert.equal(f.browser.scrollY, 40);
  assert.equal(f.main.style.scrollBehavior, 'smooth');
  assert.equal(f.browser.location.href, 'https://example.test/moments?page=2#item');
  assert.equal(f.events.size, 0);
  f.main.scrollTop = 90;
  restoreTranslationPosition(f.browser);
  f.tick();
  assert.equal(f.main.scrollTop, 90);
});

test('a position from a different page or an expired reload is discarded', () => {
  for (const reason of ['route', 'expired']) {
    const f = fixture();
    saveTranslationPosition(f.browser);
    if (reason === 'route') f.browser.location.href = 'https://example.test/photos';
    else {
      const [key, raw] = [...f.storage][0];
      f.storage.set(key, JSON.stringify({ ...JSON.parse(raw), savedAt: Date.now() - 61000 }));
    }
    f.main.scrollTop = 0;
    restoreTranslationPosition(f.browser);
    f.tick();
    assert.equal(f.main.scrollTop, 0);
    assert.equal(f.storage.size, 0);
  }
});

test('restoration waits for content height and stops as soon as the visitor interacts', () => {
  const f = fixture();
  saveTranslationPosition(f.browser);
  let height = 100,
    top = 0;
  Object.defineProperty(f.main, 'scrollTop', {
    get: () => top,
    set: (value) => {
      top = Math.min(value, height);
    },
  });
  restoreTranslationPosition(f.browser);
  f.tick();
  assert.equal(top, 100);
  height = 1000;
  f.tick();
  assert.equal(top, 620);
  assert.equal(f.timers.size, 0);
  saveTranslationPosition(f.browser);
  restoreTranslationPosition(f.browser);
  f.events.get('wheel')();
  top = 77;
  f.tick();
  assert.equal(top, 77);
  assert.equal(f.events.size, 0);
});

test('malformed and blocked session storage do not interrupt translation', () => {
  const f = fixture();
  f.storage.set('nuonuo.translation.position', '{invalid');
  assert.doesNotThrow(() => restoreTranslationPosition(f.browser));
  f.browser.sessionStorage = {
    getItem() {
      throw Error('blocked');
    },
    setItem() {
      throw Error('blocked');
    },
    removeItem() {
      throw Error('blocked');
    },
  };
  assert.doesNotThrow(() => saveTranslationPosition(f.browser));
  assert.doesNotThrow(() => restoreTranslationPosition(f.browser));
});
