// SPDX-License-Identifier: GPL-3.0-only
(() => {
  'use strict';

  const preferenceKey = 'serenity-lumen-color-mode';
  const systemMode = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
  const applyMode = () => {
    let stored = '';
    try {
      stored = localStorage.getItem(preferenceKey) || '';
    } catch {}
    document.documentElement.dataset.serenityTheme =
      stored === 'dark' || (stored !== 'light' && systemMode?.matches) ? 'dark' : 'light';
  };
  applyMode();
  systemMode?.addEventListener?.('change', applyMode);
  window.addEventListener('storage', (event) => {
    if (event.key === preferenceKey || event.key === null) applyMode();
  });
  const ready = () => {
    document.querySelectorAll('[data-mochi-back]').forEach((link) => {
      link.addEventListener('click', (event) => {
        if (
          event.defaultPrevented ||
          event.button !== 0 ||
          event.ctrlKey ||
          event.metaKey ||
          event.shiftKey ||
          event.altKey
        )
          return;
        let sameOrigin = false;
        try {
          sameOrigin = !!document.referrer && new URL(document.referrer).origin === location.origin;
        } catch {}
        if (sameOrigin && history.length > 1) {
          event.preventDefault();
          history.back();
        }
      });
    });
  };
  if (document.readyState === 'loading')
    document.addEventListener('DOMContentLoaded', ready, {
      once: true,
    });
  else ready();
})();
