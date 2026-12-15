// SPDX-License-Identifier: GPL-3.0-only
export function attachViewportModal(element, onClose) {
  if (!element) return;
  const placeholder = document.createComment('theme-modal');
  element.before(placeholder);
  const focused = document.activeElement;
  document.body.append(element);
  const containers = [document.body, ...document.querySelectorAll('.theme .scroll')];
  const overflow = containers.map((node) => node.style.overflow);
  containers.forEach((node) => {
    node.style.overflow = 'hidden';
  });
  const close = () => onClose?.();
  const closeButton = element.querySelector('button');
  closeButton?.addEventListener('click', close);
  const keydown = (event) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      event.stopPropagation();
      close();
    }
    if (event.key !== 'Tab') return;
    const nodes = [
      ...element.querySelectorAll('button:not(:disabled),a[href],input:not(:disabled)'),
    ].filter((node) => node.getClientRects().length);
    const first = nodes[0],
      last = nodes[nodes.length - 1];
    if (
      first &&
      (!element.contains(document.activeElement) ||
        (event.shiftKey ? document.activeElement === first : document.activeElement === last))
    ) {
      event.preventDefault();
      (event.shiftKey ? last : first).focus();
    }
  };
  const click = (event) => {
    if (event.target === element) close();
  };
  document.addEventListener('keydown', keydown, true);
  element.addEventListener('click', click);
  (element.hasAttribute('data-modal-initial-focus') ? element : closeButton)?.focus({
    preventScroll: true,
  });
  return () => {
    document.removeEventListener('keydown', keydown, true);
    element.removeEventListener('click', click);
    closeButton?.removeEventListener('click', close);
    containers.forEach((node, index) => {
      node.style.overflow = overflow[index];
    });
    if (placeholder.parentNode) {
      placeholder.before(element);
      placeholder.remove();
    }
    if (focused?.isConnected)
      focused.focus({
        preventScroll: true,
      });
  };
}
