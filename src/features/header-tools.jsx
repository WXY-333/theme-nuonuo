// SPDX-License-Identifier: GPL-3.0-only
import * as React from 'react';

export function HeaderTools({ children }) {
  const [open, setOpen] = React.useState(false);
  const [roamingOpen, setRoamingOpen] = React.useState(false);
  const container = React.useRef(null);
  const trigger = React.useRef(null);
  const panelId = React.useId();
  const wasRoamingOpen = React.useRef(false);
  React.useLayoutEffect(() => {
    if (wasRoamingOpen.current && !roamingOpen && open) {
      container.current
        ?.querySelector('#theme-roaming-root')
        ?.shadowRoot?.querySelector('.tr-trigger')
        ?.focus({ preventScroll: true });
    }
    wasRoamingOpen.current = roamingOpen;
  }, [roamingOpen, open]);
  const locationKey = window.location.pathname + window.location.search;
  React.useEffect(() => {
    setOpen(false);
  }, [locationKey]);
  React.useEffect(() => {
    const close = () => setOpen(false);
    const query = window.matchMedia('(max-width: 900px)');
    query.addEventListener('change', close);
    document.addEventListener('nuonuo:close-tools', close);
    return () => {
      query.removeEventListener('change', close);
      document.removeEventListener('nuonuo:close-tools', close);
    };
  }, []);
  React.useEffect(() => {
    if (!open) {
      document.dispatchEvent(new Event('nuonuo:tools-closed'));
      if (window.matchMedia('(max-width: 900px)').matches) window.ThemeRoaming?.close?.();
      return;
    }
    document.dispatchEvent(new Event('nuonuo:close-navigation'));
    const outside = (event) => {
      if (!container.current?.contains(event.target)) setOpen(false);
    };
    document.addEventListener('pointerdown', outside);
    document.addEventListener('focusin', outside);
    container.current
      ?.querySelector('.header-actions button:not(:disabled)')
      ?.focus({ preventScroll: true });
    return () => {
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('focusin', outside);
    };
  }, [open]);
  React.useEffect(() => {
    let shadowObserver, host;
    const findHost = () => {
      const next = container.current?.querySelector('#theme-roaming-root');
      if (host === next) return;
      host = next;
      shadowObserver?.disconnect();
      if (!host?.shadowRoot) {
        setRoamingOpen(false);
        return;
      }
      const update = () => setRoamingOpen(!!host.shadowRoot.querySelector('.tr-panel'));
      shadowObserver = new MutationObserver(update);
      shadowObserver.observe(host.shadowRoot, { childList: true, subtree: true });
      update();
    };
    const observer = new MutationObserver(findHost);
    observer.observe(container.current, { childList: true, subtree: true });
    findHost();
    return () => {
      observer.disconnect();
      shadowObserver?.disconnect();
    };
  }, []);
  return (
    <div
      className={`header-tools${open ? ' is-open' : ''}`}
      ref={container}
      data-roaming-open={roamingOpen}
      onKeyDown={(event) => {
        if (
          event.key !== 'Escape' ||
          event.defaultPrevented ||
          container.current?.querySelector('.language-panel') ||
          roamingOpen
        )
          return;
        event.preventDefault();
        setOpen(false);
        trigger.current?.focus({ preventScroll: true });
      }}
    >
      <button
        type="button"
        className="round header-tools-trigger"
        ref={trigger}
        aria-label={open ? '收起工具菜单' : '打开工具菜单'}
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen(!open)}
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <path className="tools-line tools-line-top" d="M4 12h16" />
          <path className="tools-line tools-line-middle" d="M4 12h16" />
          <path className="tools-line tools-line-bottom" d="M4 12h16" />
        </svg>
      </button>
      <div className="header-actions" id={panelId} aria-label="顶部工具">
        {children}
      </div>
    </div>
  );
}
