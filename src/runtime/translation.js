// SPDX-License-Identifier: GPL-3.0-only
import { saveTranslationPosition, restoreTranslationPosition } from './translation-position.js';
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
  let active = false;
  const pendingRequests = new Set();
  const cancelRequests = () => {
    for (const request of pendingRequests) {
      try {
        request.abort();
      } catch {
        /* Late callbacks are also guarded below. */
      }
    }
    pendingRequests.clear();
  };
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
    if (engine) saveTranslationPosition(browser());
    failed = true;
    active = false;
    generation++;
    cancelRequests();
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
          // Guard only this translation engine, leaving the site's other requests untouched.
          const execute = engine.execute;
          engine.execute = function (...args) {
            if (!active) return '';
            return execute.apply(this, args);
          };
          const send = engine.request.send;
          engine.request.send = function (
            url,
            data,
            extra,
            success,
            method,
            async,
            headers,
            failure,
            log,
          ) {
            if (!active) return;
            const epoch = generation;
            let request;
            const guard =
              (callback) =>
              (...args) => {
                pendingRequests.delete(request);
                if (active && epoch === generation) return callback?.(...args);
              };
            request = send.call(
              this,
              url,
              data,
              extra,
              guard(success),
              method,
              async,
              headers,
              guard(failure),
              log,
            );
            if (request && request.readyState !== 4) pendingRequests.add(request);
            return request;
          };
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
      active = false;
      cancelRequests();
      const needsRestore = snapshot.busy || snapshot.language !== 'original';
      if (needsRestore && engine) {
        // Restore saved source text on the existing nodes; do not recreate React's DOM.
        saveTranslationPosition(browser());
        try {
          if (engine.node && !engine.node.data) engine.node.data = new Map();
          engine.reset({ selectLanguageRefreshRender: false, notTranslateTip: false });
          engine.listener.use = false;
          engine.to = 'chinese_simplified';
          engine.storage.set('to', 'chinese_simplified');
          browser().document.documentElement.lang = 'zh-CN';
          restoreTranslationPosition(browser());
        } catch {
          // Keep a full reload only as a recovery path if the library cannot restore its nodes.
          browser().location.reload();
          return;
        }
      }
      try {
        browser().sessionStorage.removeItem(fallbackKey);
      } catch {
        /* Optional storage. */
      }
      publish({ language: 'original', busy: false, error: '', retryLanguage: '' });
      return;
    }
    if (snapshot.busy) return;
    const request = ++generation;
    cancelRequests();
    active = true;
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
      restoreTranslationPosition(browser());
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
