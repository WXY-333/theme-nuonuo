// SPDX-License-Identifier: GPL-3.0-only
const preferenceKey = 'nuonuo.translation.language';
const fallbackKey = 'nuonuo.translation.fallback';
const fallbackParameter = 'nuonuo-translation';
export const translationLanguages = [
  { id: 'original', label: '简体中文', lang: 'zh-CN' },
  { id: 'english', label: 'English', lang: 'en' },
  { id: 'chinese_traditional', label: '繁體中文', lang: 'zh-TW' },
  { id: 'japanese', label: '日本語', lang: 'ja' },
  { id: 'korean', label: '한국어', lang: 'ko' },
];
const supported = (id) => translationLanguages.some((item) => item.id === id);

export function createPageTranslator({
  load = () => import('i18n-jsautotranslate').then((module) => module.default),
  browser = () => window,
  timeout = 20000,
} = {}) {
  let snapshot = { language: 'original', busy: false, error: '', retryLanguage: '' };
  let loading, engine, timer;
  let failed = false;
  let generation = 0;
  const listeners = new Set();
  const memory = new Map();
  const read = (key) => {
    try {
      return browser().localStorage.getItem(key) || memory.get(key);
    } catch {
      return memory.get(key);
    }
  };
  const write = (key, value) => {
    memory.set(key, value);
    try {
      browser().localStorage.setItem(key, value);
      return true;
    } catch {
      /* Storage is optional. */
      return false;
    }
  };
  const publish = (change) => {
    snapshot = { ...snapshot, ...change };
    for (const listener of listeners) listener();
  };
  const fail = () => {
    if (failed || snapshot.language === 'original') return;
    const language = snapshot.language;
    failed = true;
    generation++;
    clearTimeout(timer);
    const saved = write(preferenceKey, 'original');
    let sessionSaved = false;
    try {
      browser().sessionStorage.setItem(fallbackKey, language);
      sessionSaved = true;
    } catch {
      /* Session storage is optional. */
    }
    browser().document.documentElement.lang = 'zh-CN';
    publish({
      language: 'original',
      busy: false,
      error: '翻译暂不可用，已显示简体中文。',
      retryLanguage: language,
    });
    if (engine) {
      // Reload cancels late translation responses and removes partially translated text.
      if (saved || sessionSaved) browser().location.reload();
      else {
        const url = new URL(browser().location.href);
        url.searchParams.set(fallbackParameter, 'original');
        browser().location.replace(url.href);
      }
    }
  };
  async function initialize() {
    if (!loading)
      loading = load()
        .then((instance) => {
          engine = instance;
          engine.selectLanguageTag.show = false;
          engine.service.use('client.edge');
          // Namespace the library's target and text cache; tolerate blocked localStorage.
          engine.storage.get = (key) => read('nuonuo.translate.v4.' + key);
          engine.storage.set = (key, value) => write('nuonuo.translate.v4.' + key, value);
          engine.language.setLocal('chinese_simplified');
          engine.ignore.tag.push('input', 'textarea', 'select', 'option', 'form');
          engine.ignore.class.push('notranslate');
          engine.ignore.class.push('language-switcher');
          engine.ignore.class.push('nuonuo-no-translate');
          engine.lifecycle.execute.translateNetworkAfter.push((result) => {
            if (result.to && result.to !== snapshot.language) return;
            if (result.result !== 1) fail();
          });
          engine.lifecycle.execute.renderFinish.push((result) => {
            if (snapshot.language === 'original' || (result?.to && result.to !== snapshot.language))
              return;
            clearTimeout(timer);
            if (!failed) {
              browser().document.documentElement.lang =
                translationLanguages.find((item) => item.id === snapshot.language)?.lang || 'zh-CN';
            }
            publish({ busy: false, error: failed ? snapshot.error : '' });
          });
          return engine;
        })
        .catch((error) => {
          loading = null;
          throw error;
        });
    return loading;
  }
  async function select(language) {
    if (!supported(language)) throw new Error('Unsupported translation language');
    if (language === 'original') {
      generation++;
      clearTimeout(timer);
      write(preferenceKey, 'original');
      const needsReload = engine || snapshot.busy || snapshot.language !== 'original';
      try {
        browser().sessionStorage.removeItem(fallbackKey);
      } catch {
        /* Optional storage. */
      }
      publish({ language: 'original', busy: false, error: '', retryLanguage: '' });
      if (needsReload) {
        // A fresh document also cancels in-flight translations and restores React's original text.
        browser().location.reload();
      }
      return;
    }
    if (snapshot.busy) return;
    const request = ++generation;
    failed = false;
    try {
      browser().sessionStorage.removeItem(fallbackKey);
      const url = new URL(browser().location.href);
      if (url.searchParams.has(fallbackParameter)) {
        url.searchParams.delete(fallbackParameter);
        browser().history.replaceState(browser().history.state, '', url.href);
      }
    } catch {
      /* Optional browser history and storage. */
    }
    publish({ language, busy: true, error: '', retryLanguage: '' });
    timer = setTimeout(fail, timeout);
    try {
      const instance = await initialize();
      if (request !== generation) return;
      const root = browser().document.querySelector('.theme');
      if (!root) throw new Error('Theme root unavailable');
      for (const editable of root.querySelectorAll('[contenteditable], [translate="no"]')) {
        editable.classList.add('nuonuo-no-translate');
      }
      instance.setDocuments([root]);
      instance.listener.start();
      publish({ language });
      write(preferenceKey, language);
      instance.changeLanguage(language);
    } catch {
      fail();
    }
  }
  return {
    getSnapshot: () => snapshot,
    subscribe: (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    select,
    restore: (defaultLanguage = 'original') => {
      let fallback;
      try {
        fallback = browser().sessionStorage.getItem(fallbackKey);
        browser().sessionStorage.removeItem(fallbackKey);
      } catch {
        /* Optional storage. */
      }
      let forceOriginal = false;
      try {
        forceOriginal =
          new URL(browser().location.href).searchParams.get(fallbackParameter) === 'original';
      } catch {
        /* Optional URL. */
      }
      if (fallback || forceOriginal) {
        write(preferenceKey, 'original');
        browser().document.documentElement.lang = 'zh-CN';
        publish({
          language: 'original',
          busy: false,
          error: '翻译暂不可用，已显示简体中文。',
          retryLanguage: supported(fallback) ? fallback : 'english',
        });
        return;
      }
      const preference = read(preferenceKey);
      const language = supported(preference) ? preference : defaultLanguage;
      if (supported(language) && language !== 'original') return select(language);
    },
  };
}

export const pageTranslator = createPageTranslator();
