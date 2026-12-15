// SPDX-License-Identifier: GPL-3.0-only
/**
 * Theme: theme-nuonuo
 * Author: Serenity
 * Build: 2026-08-26 17:57:32
 * Fingerprint: 166f8a5fc089e34f
 * Copyright (c) 2026 Serenity.
 * Copyright (c) 2026 Wangxinyang.
 * SPDX-License-Identifier: GPL-3.0-only
 * License text: see LICENSE in the repository root.
 */

(function () {
  'use strict';

  var viewCopy = {
    login: {
      kicker: 'WELCOME BACK',
      headline: '回到这里，<br>继续写未完的故事。',
      description: '你的内容、灵感与每一次认真记录，都在这里安静地等你。',
    },
    forgot: {
      kicker: 'RECOVER ACCESS',
      headline: '别着急，<br>故事仍可以继续。',
      description: '输入注册邮箱，我们会安全地帮助你重新取得访问凭证。',
    },
  };
  function setTheme(mode) {
    document.documentElement.dataset.serenityTheme = mode;
    try {
      localStorage.setItem('serenity-lumen-color-mode', mode);
    } catch (_) {
      /* storage is optional */
    }
  }
  function bindThemeToggle() {
    var button = document.querySelector('.lumen-auth-theme-toggle');
    if (!button) return;
    button.addEventListener('click', function () {
      setTheme(document.documentElement.dataset.serenityTheme === 'dark' ? 'light' : 'dark');
    });
  }
  function updateIntro(viewName) {
    var copy = viewCopy[viewName];
    var kicker = document.getElementById('lumen-auth-kicker');
    var headline = document.getElementById('lumen-auth-headline');
    var description = document.getElementById('lumen-auth-description');
    if (!copy || !kicker || !headline || !description) return;
    kicker.textContent = copy.kicker;
    headline.innerHTML = copy.headline;
    description.textContent = copy.description;
  }
  function showView(viewName) {
    var target = document.getElementById('view-' + viewName);
    if (!target) return;
    document.querySelectorAll('.lumen-auth-view').forEach(function (view) {
      var active = view === target;
      view.classList.toggle('is-active', active);
      view.setAttribute('aria-hidden', active ? 'false' : 'true');
    });
    var panel = document.querySelector('.lumen-auth-panel');
    if (panel) panel.setAttribute('data-current-view', viewName);
    updateIntro(viewName);
    var focusTarget = target.querySelector('input:not([type="hidden"])');
    if (focusTarget)
      window.setTimeout(function () {
        focusTarget.focus({
          preventScroll: true,
        });
      }, 90);
  }
  function bindViewSwitching() {
    var forgotView = document.getElementById('view-forgot');
    if (forgotView) {
      var forgotLink =
        document.querySelector('#view-login .form-item-extra-link') ||
        document.querySelector('#view-login a[href*="password-reset"]');
      if (forgotLink) {
        forgotLink.addEventListener('click', function (event) {
          event.preventDefault();
          showView('forgot');
        });
      }
    }
    document.querySelectorAll('[data-auth-view-target]').forEach(function (button) {
      button.addEventListener('click', function () {
        showView(button.dataset.authViewTarget);
      });
    });
  }
  function bindFormState() {
    document
      .querySelectorAll('.lumen-auth-form input:not([type="hidden"])')
      .forEach(function (input) {
        var update = function () {
          var wrapper = input.closest('.form-input');
          if (wrapper) wrapper.classList.toggle('has-value', Boolean(input.value));
        };
        input.addEventListener('input', update);
        input.addEventListener('change', update);
        update();
      });
    document.querySelectorAll('.lumen-auth-form form').forEach(function (form) {
      form.addEventListener('submit', function () {
        var button = form.querySelector('button[type="submit"]');
        if (!button || button.dataset.pending === 'true') return;
        button.dataset.pending = 'true';
        button.dataset.originalText = button.textContent || '';
        button.disabled = true;
        button.textContent =
          form.id === 'signup-form'
            ? '正在创建账户…'
            : form.id === 'lumen-reset-form'
              ? '正在发送…'
              : '正在验证…';
      });
    });
  }
  function bindEmailCodeButton() {
    var button = document.getElementById('emailCodeSendButton');
    if (!button || typeof MutationObserver === 'undefined') return;
    new MutationObserver(function () {
      var text = (button.textContent || '').trim();
      button.classList.toggle('is-sending', /发送中|sending/i.test(text));
      button.classList.toggle('is-sent', /成功|success/i.test(text));
    }).observe(button, {
      childList: true,
      characterData: true,
      subtree: true,
    });
  }
  function renderDate() {
    var target = document.querySelector('[data-lumen-auth-date]');
    if (!target) return;
    try {
      target.textContent = new Intl.DateTimeFormat('zh-CN', {
        month: '2-digit',
        day: '2-digit',
        weekday: 'short',
      }).format(new Date());
    } catch (_) {
      var now = new Date();
      target.textContent =
        String(now.getMonth() + 1).padStart(2, '0') +
        ' · ' +
        String(now.getDate()).padStart(2, '0');
    }
  }
  document.addEventListener('DOMContentLoaded', function () {
    bindThemeToggle();
    bindViewSwitching();
    bindFormState();
    bindEmailCodeButton();
    renderDate();
  });
})();
