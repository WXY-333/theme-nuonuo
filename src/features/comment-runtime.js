// SPDX-License-Identifier: GPL-3.0-only
import { loadAvatarConfig } from './comment-avatar.js';
const assets = new Map();
const imports = new Map();
let sequence = 0;
const clean = (value) => (typeof value === 'string' ? value.trim() : '');
const commentAsset = (value) => /\/plugins\/[^/]*comment[^/]*\/.*\.(js|css)(?:[?#]|$)/i.test(value);
function remember(value, type = '') {
  if (!value || !commentAsset(value)) return;
  try {
    const url = new URL(value, location.href);
    if (url.origin === location.origin)
      assets.set(url.href, {
        url: url.href,
        type,
      });
  } catch {}
}
export function rememberCommentAssets(doc) {
  for (const node of doc.querySelectorAll('script[src],link[rel="stylesheet"][href]')) {
    remember(
      node.getAttribute(node.tagName === 'SCRIPT' ? 'src' : 'href'),
      node.getAttribute('type') || '',
    );
  }
  for (const script of doc.querySelectorAll('script[type="module"]:not([src])')) {
    const pattern = /(?:from\s*|import\s*\()\s*["']([^"']+)["']/g;
    for (const match of script.textContent.matchAll(pattern)) remember(match[1], 'module');
  }
}
async function renderer() {
  rememberCommentAssets(document);
  const paths = [...assets.keys()];
  if (paths.some((path) => /PluginCommentNext|comment-next/i.test(path))) return 'next';
  if (paths.some((path) => /PluginCommentWidget|comment-widget/i.test(path))) return 'widget';
  const config = await loadAvatarConfig();
  if (config) return config.next ? 'next' : 'widget';
  throw new Error('Comment plugin unavailable');
}
function ensureNextLoader() {
  const remembered = [...assets.values()].find((asset) =>
    /comment-next-loader\.js(?:[?#]|$)/i.test(asset.url),
  );
  const address =
    remembered?.url || '/plugins/PluginCommentNext/assets/static/comment-next-loader.js';
  const url = new URL(address, location.origin).href;
  if ([...document.scripts].some((script) => script.src === url)) return;
  const script = document.createElement('script');
  script.src = url;
  script.async = true;
  script.addEventListener('error', () => script.remove(), {
    once: true,
  });
  document.head.append(script);
}
function importWidget() {
  const remembered = [...assets.values()].find((asset) =>
    /PluginCommentWidget\/.*\/comment-widget\.js(?:[?#]|$)/i.test(asset.url),
  );
  const address = remembered?.url || '/plugins/PluginCommentWidget/assets/static/comment-widget.js';
  if (!imports.has(address)) {
    const task = import(address).catch((error) => {
      imports.delete(address);
      throw error;
    });
    imports.set(address, task);
  }
  return imports.get(address);
}
function awaitDefinition() {
  if (customElements.get('comment-widget')) return Promise.resolve();
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error('Comment component unavailable')), 10000);
    customElements.whenDefined('comment-widget').then(() => {
      clearTimeout(timer);
      resolve();
    });
  });
}
export function mountSubjectComments(host, subject, source = null) {
  if (!host || !clean(subject?.name)) return;
  const existing = source?.querySelector('[id^="comment-content-"]');
  const content = existing || document.createElement('div');
  const marker = existing ? document.createComment('theme-comment-source') : null;
  if (marker) existing.before(marker);
  if (!content.id) content.id = 'nuonuo-comment-' + ++sequence;
  host.replaceChildren(content);
  let disposed = false,
    attempt = 0;
  const start = async () => {
    const current = ++attempt;
    try {
      const mode = await renderer();
      if (disposed || current !== attempt) return;
      if (mode === 'next') {
        let component = content.querySelector('comment-widget');
        if (!component) {
          component = document.createElement('comment-widget');
          for (const [name, value] of Object.entries({
            ...subject,
            version: subject.version || 'v1alpha1',
            'color-scheme': 'auto',
          }))
            component.setAttribute(name, String(value));
          content.replaceChildren(component);
        }
        ensureNextLoader();
        await awaitDefinition();
      } else {
        const widget = await importWidget();
        if (disposed || current !== attempt) return;
        if (!content.querySelector('comment-widget')) {
          if (typeof widget.init !== 'function') throw new Error('Comment renderer unavailable');
          await widget.init('#' + content.id, {
            ...subject,
            version: subject.version || 'v1alpha1',
            colorScheme: 'auto',
          });
        }
      }
    } catch {
      if (disposed || current !== attempt) return;
      const message = document.createElement('p');
      message.textContent = '评论组件暂时无法加载，请稍后重试。';
      message.setAttribute('role', 'status');
      const retry = document.createElement('button');
      retry.type = 'button';
      retry.textContent = '重试';
      retry.addEventListener(
        'click',
        () => {
          content.replaceChildren();
          start();
        },
        {
          once: true,
        },
      );
      content.replaceChildren(message, retry);
    }
  };
  start();
  return () => {
    disposed = true;
    attempt++;
    if (marker?.parentNode) {
      marker.before(content);
      marker.remove();
    } else if (content.parentNode === host) content.remove();
  };
}
export function mountMomentComments(host, moment) {
  return mountSubjectComments(host, {
    group: 'moment.halo.run',
    kind: 'Moment',
    name: String(moment.id || ''),
  });
}
export function mountGuestbookComments(host) {
  const source = document.getElementById('halo-guestbook-comment-source');
  if (!source) return;
  const component = source.querySelector('comment-widget');
  const name = source.dataset.subjectName || component?.getAttribute('name');
  return mountSubjectComments(
    host,
    {
      group: 'content.halo.run',
      kind: 'SinglePage',
      name,
    },
    source,
  );
}
