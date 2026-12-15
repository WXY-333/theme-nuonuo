// SPDX-License-Identifier: GPL-3.0-only
function installQuickScroll() {
  if (!document.body || document.getElementById('serenity-quick-scroll')) return;
  const nav = document.createElement('nav');
  nav.id = 'serenity-quick-scroll';
  nav.className = 'quick-scroll-controls';
  nav.setAttribute('aria-label', '\u9875\u9762\u5feb\u901f\u6eda\u52a8');
  for (const [direction, label, path] of [
    ['top', '\u56de\u5230\u9876\u90e8', 'M6 14l6-6 6 6'],
    ['bottom', '\u6ed1\u5230\u5e95\u90e8', 'M6 10l6 6 6-6'],
  ]) {
    const button = document.createElement('button');
    button.type = 'button';
    button.title = label;
    button.setAttribute('aria-label', label);
    button.innerHTML = `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${path}"/></svg>`;
    button.addEventListener('click', () => {
      const root = document.querySelector('.theme .scroll') || document.scrollingElement;
      if (!root) return;
      root.scrollTo({
        top: direction === 'top' ? 0 : root.scrollHeight,
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
          ? 'instant'
          : 'smooth',
      });
    });
    nav.append(button);
  }
  document.body.append(nav);
}
if (document.readyState === 'loading')
  document.addEventListener('DOMContentLoaded', installQuickScroll, {
    once: true,
  });
else installQuickScroll();
