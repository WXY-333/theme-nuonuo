// SPDX-License-Identifier: GPL-3.0-only
import * as React from 'react';
import { CheckIcon, LoaderCircleIcon } from '../components/icons.jsx';
import { pageTranslator, translationLanguages } from '../runtime/translation.js';
import '../styles/language-switcher.css';

const languageBadges = {
  original: '简',
  chinese_traditional: '繁',
  english: 'EN',
  japanese: 'あ',
  korean: '한',
};

export function LanguageSwitcher({ enabled = false, defaultLanguage = 'original' }) {
  const state = React.useSyncExternalStore(pageTranslator.subscribe, pageTranslator.getSnapshot);
  const [open, setOpen] = React.useState(false);
  const container = React.useRef(null);
  const trigger = React.useRef(null);
  const focusAfterClose = React.useRef(false);
  const panelId = React.useId();
  React.useLayoutEffect(() => {
    if (!open && focusAfterClose.current) {
      focusAfterClose.current = false;
      trigger.current?.focus({ preventScroll: true });
    }
  }, [open]);
  React.useEffect(() => {
    if (enabled) pageTranslator.restore(defaultLanguage);
  }, [enabled, defaultLanguage]);
  React.useEffect(() => {
    const close = () => setOpen(false);
    document.addEventListener('nuonuo:tools-closed', close);
    return () => document.removeEventListener('nuonuo:tools-closed', close);
  }, []);
  React.useEffect(() => {
    if (!open) return;
    const outside = (event) => {
      if (!container.current?.contains(event.target)) setOpen(false);
    };
    const escape = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        focusAfterClose.current = true;
        setOpen(false);
      }
    };
    document.addEventListener('pointerdown', outside);
    document.addEventListener('keydown', escape);
    container.current?.querySelector('[aria-pressed="true"]')?.focus();
    return () => {
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('keydown', escape);
    };
  }, [open]);
  if (!enabled) return null;
  return (
    <div className="language-switcher notranslate" translate="no" ref={container}>
      <button
        type="button"
        ref={trigger}
        className={`round language-trigger${state.language !== 'original' ? ' is-translated' : ''}`}
        aria-label="选择语言"
        title="语言 / Language"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen(!open)}
      >
        {state.busy ? (
          <LoaderCircleIcon size={17} className="language-spinner" />
        ) : (
          <svg
            className="language-symbol"
            width={17}
            height={17}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.8}
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            focusable="false"
          >
            <path d="M3 5h12M9 3v2M12.5 5c-.7 5-3.9 9.2-9 12M5.5 8.5c1.3 2.7 3.5 5.2 6.5 7" />
            <path d="m13 21 4-10 4 10M14.4 17.5h5.2" />
          </svg>
        )}
        <span className="header-tool-label">语言</span>
      </button>
      {open ? (
        <section id={panelId} className="language-panel" aria-label="语言选择">
          <div className="language-panel-content">
            <button
              type="button"
              className="language-back"
              onClick={() => {
                focusAfterClose.current = true;
                setOpen(false);
              }}
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="m10 5-7 7 7 7M3 12h18" />
              </svg>
              <span>返回工具</span>
            </button>
            <strong>
              语言 <span>/ Language</span>
            </strong>
            <div className="language-options" role="group" aria-label="可选语言">
              {translationLanguages.map((language) => (
                <button
                  type="button"
                  key={language.id}
                  lang={language.lang}
                  aria-pressed={state.language === language.id}
                  disabled={state.busy && language.id !== 'original'}
                  onClick={() => pageTranslator.select(language.id)}
                >
                  <span
                    className={`language-badge language-badge-${language.id}`}
                    aria-hidden="true"
                  >
                    {languageBadges[language.id]}
                  </span>
                  <span className="language-label">{language.label}</span>
                  {state.language === language.id ? <CheckIcon size={15} /> : null}
                </button>
              ))}
            </div>
            <p className="language-status" role="status" aria-live="polite">
              {state.error || (state.busy ? '正在翻译…' : '在线翻译由 Microsoft 提供')}
            </p>
            {state.error ? (
              <button
                type="button"
                className="language-retry"
                onClick={() =>
                  pageTranslator.select(
                    state.retryLanguage ||
                      (defaultLanguage === 'original' ? 'english' : defaultLanguage),
                  )
                }
              >
                重新尝试
              </button>
            ) : null}
          </div>
        </section>
      ) : null}
    </div>
  );
}
