// SPDX-License-Identifier: GPL-3.0-only
const key = 'nuonuo.translation.position';
const selectors = ['.theme main.scroll', '.article-modal-scroll'];
const coordinate = (value) => Math.max(0, Number(value) || 0);

export function saveTranslationPosition(browser) {
  try {
    browser.sessionStorage.setItem(
      key,
      JSON.stringify({
        href: browser.location.href,
        savedAt: Date.now(),
        window: { top: coordinate(browser.scrollY), left: coordinate(browser.scrollX) },
        containers: selectors.flatMap((selector) => {
          const element = browser.document.querySelector(selector);
          return element
            ? [
                {
                  selector,
                  top: coordinate(element.scrollTop),
                  left: coordinate(element.scrollLeft),
                },
              ]
            : [];
        }),
      }),
    );
  } catch {
    // Reading can continue even when optional session storage is blocked.
  }
}

export function restoreTranslationPosition(browser) {
  let position;
  try {
    const saved = browser.sessionStorage.getItem(key);
    browser.sessionStorage.removeItem(key);
    if (!saved) return;
    position = JSON.parse(saved);
    if (
      position.href !== browser.location.href ||
      Date.now() - position.savedAt > 60000 ||
      !Number.isFinite(position.savedAt) ||
      !Array.isArray(position.containers)
    )
      return;
  } catch {
    return;
  }
  const events = ['wheel', 'touchstart', 'pointerdown', 'keydown', 'popstate', 'pagehide'];
  const deadline = Date.now() + 2000;
  let timer;
  let stopped = false;
  const stop = () => {
    stopped = true;
    browser.clearTimeout(timer);
    for (const event of events) browser.removeEventListener(event, stop, true);
  };
  for (const event of events)
    browser.addEventListener(event, stop, { capture: true, passive: true });
  const apply = () => {
    if (stopped) return;
    if (browser.location.href !== position.href || Date.now() > deadline) {
      stop();
      return;
    }
    let ready = true;
    for (const item of position.containers) {
      if (!selectors.includes(item.selector)) continue;
      const element = browser.document.querySelector(item.selector);
      if (!element) {
        ready = false;
        continue;
      }
      const behavior = element.style.scrollBehavior;
      element.style.scrollBehavior = 'auto';
      element.scrollTop = coordinate(item.top);
      element.scrollLeft = coordinate(item.left);
      element.style.scrollBehavior = behavior;
      if (
        Math.abs(element.scrollTop - coordinate(item.top)) > 1 ||
        Math.abs(element.scrollLeft - coordinate(item.left)) > 1
      )
        ready = false;
    }
    browser.scrollTo({
      top: coordinate(position.window?.top),
      left: coordinate(position.window?.left),
      behavior: 'instant',
    });
    if (ready) stop();
    else timer = browser.setTimeout(apply, 50);
  };
  // Run after React's initial route layout and the first rendering frame.
  timer = browser.setTimeout(apply, 0);
}
