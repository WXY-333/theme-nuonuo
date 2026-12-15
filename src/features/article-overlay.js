// SPDX-License-Identifier: GPL-3.0-only
// Keep the mounted list as the article dialog's origin, even while its URL changes.
export function captureArticleOrigin(current, { href, route, title, container, focused }) {
  if (current) return current;
  return {
    href,
    route,
    title,
    container,
    focused,
    scrollTop: Math.max(0, Number(container?.scrollTop) || 0),
    scrollLeft: Number(container?.scrollLeft) || 0,
  };
}
export function restoreArticleOrigin(origin) {
  if (!origin) return;
  const container = origin.container;
  if (container && container.isConnected !== false) {
    const behavior = container.style?.scrollBehavior;
    if (container.style) container.style.scrollBehavior = 'auto';
    container.scrollTop = origin.scrollTop;
    container.scrollLeft = origin.scrollLeft;
    if (container.style) container.style.scrollBehavior = behavior || '';
  }
  if (origin.focused?.isConnected)
    origin.focused.focus({
      preventScroll: true,
    });
}
export function articleFromBootstrap(bootstrap, normalize) {
  if (!bootstrap?.primary) return null;
  return {
    ...normalize(bootstrap.primary),
    relatedPosts: (bootstrap.posts || []).map(normalize),
  };
}
