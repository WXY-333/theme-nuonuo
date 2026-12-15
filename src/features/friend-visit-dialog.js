// SPDX-License-Identifier: GPL-3.0-only
import { attachViewportModal } from './viewport-modal.js';
import { friendAvatarProps, friendVisitTarget } from './friend-links.js';
export function createFriendVisitDialog(React, jsx) {
  return function FriendVisitDialog({ link, onClose }) {
    const titleId = React.useId();
    const target = friendVisitTarget(link);
    const mount = React.useCallback(
      (element) => {
        if (!element || !target) return;
        const restore = attachViewportModal(element, onClose);
        const cancel = element.querySelector('[data-friend-cancel]');
        const proceed = element.querySelector('[data-friend-proceed]');
        let closeTimer;
        const afterVisit = () => {
          closeTimer = setTimeout(onClose, 0);
        };
        // This modal is moved to body; native listeners keep its controls working.
        cancel.addEventListener('click', onClose);
        proceed.addEventListener('click', afterVisit);
        return () => {
          clearTimeout(closeTimer);
          cancel.removeEventListener('click', onClose);
          proceed.removeEventListener('click', afterVisit);
          restore?.();
        };
      },
      [onClose, target?.href],
    );
    if (!target) return null;
    return jsx.jsx('div', {
      ref: mount,
      className: 'friend-visit-overlay',
      role: 'dialog',
      'aria-modal': true,
      'aria-labelledby': titleId,
      children: jsx.jsxs('section', {
        className: 'friend-visit-note',
        children: [
          jsx.jsx('button', {
            type: 'button',
            className: 'friend-visit-close',
            'aria-label': '关闭',
            children: '×',
          }),
          jsx.jsx('span', {
            className: 'friend-visit-eyebrow',
            children: '友邻来信 · VISIT',
          }),
          jsx.jsx('h2', {
            id: titleId,
            children: '准备去串个门？',
          }),
          jsx.jsxs('div', {
            className: 'friend-visit-site',
            children: [
              jsx.jsx('img', {
                ...friendAvatarProps(link),
                className: 'friend-visit-avatar',
              }),
              jsx.jsxs('div', {
                children: [
                  jsx.jsx('strong', {
                    children: target.name,
                  }),
                  jsx.jsx('span', {
                    children: target.host,
                  }),
                ],
              }),
            ],
          }),
          jsx.jsx('p', {
            className: 'friend-visit-message',
            children: '即将离开本站，在新标签页打开这位朋友的小站。',
          }),
          jsx.jsx('p', {
            className: 'friend-visit-url',
            children: target.href,
          }),
          jsx.jsxs('footer', {
            className: 'friend-visit-actions',
            children: [
              jsx.jsx('button', {
                type: 'button',
                'data-friend-cancel': '',
                children: '留在这里',
              }),
              jsx.jsxs('a', {
                href: target.href,
                target: '_blank',
                rel: 'noopener noreferrer',
                'data-friend-proceed': '',
                children: [
                  jsx.jsx('span', {
                    children: '继续前往',
                  }),
                  jsx.jsx('span', {
                    'aria-hidden': true,
                    children: '↗',
                  }),
                ],
              }),
            ],
          }),
        ],
      }),
    });
  };
}
