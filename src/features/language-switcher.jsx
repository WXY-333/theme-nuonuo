// SPDX-License-Identifier: GPL-3.0-only
import * as React from 'react';
import { CheckIcon, GlobeIcon, LoaderCircleIcon } from '../components/icons.jsx';
import { pageTranslator, translationLanguages } from '../runtime/translation.js';
import '../styles/language-switcher.css';

export function LanguageSwitcher({ enabled = false, defaultLanguage = 'original' }) {
  const state = React.useSyncExternalStore(pageTranslator.subscribe, pageTranslator.getSnapshot);
  const [open, setOpen] = React.useState(false);
  const container = React.useRef(null);
  const trigger = React.useRef(null);
  const panelId = React.useId();
  React.useEffect(() => {
    if (enabled) pageTranslator.restore(defaultLanguage);
  }, [enabled, defaultLanguage]);
  React.useEffect(() => {
    if (!open) return;
    const outside = (event) => {
      if (!container.current?.contains(event.target)) setOpen(false);
    };
    const escape = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setOpen(false);
        trigger.current?.focus();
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
          <GlobeIcon size={17} />
        )}
      </button>
      {open ? (
        <section id={panelId} className="language-panel" aria-label="语言选择">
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
                <span>{language.label}</span>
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
        </section>
      ) : null}
    </div>
  );
}
