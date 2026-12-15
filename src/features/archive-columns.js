// SPDX-License-Identifier: GPL-3.0-only
// Keep the article region as tall as its neighbouring widgets on desktop.
export function matchArchiveColumns(sidebar) {
  if (!sidebar) return;
  const main = sidebar.previousElementSibling;
  if (!main) return;
  const saved = {
    height: main.style.height,
    minHeight: main.style.minHeight,
    overflowY: main.style.overflowY,
  };
  let frame = 0;
  const reset = () => {
    main.classList.remove('archive-equal-main');
    main.classList.remove('archive-paged-main');
    main.style.height = saved.height;
    main.style.minHeight = saved.minHeight;
    main.style.overflowY = saved.overflowY;
  };
  const update = () => {
    frame = 0;
    const left = main.getBoundingClientRect(),
      right = sidebar.getBoundingClientRect();
    if (
      right.left < left.right - 4 ||
      sidebar.offsetHeight < 120 ||
      !sidebar.getClientRects().length
    ) {
      reset();
      return;
    }
    if (main.querySelector('.archive-year-paged')) {
      main.classList.remove('archive-equal-main');
      main.classList.add('archive-paged-main');
      main.style.height = 'auto';
      main.style.minHeight = `${sidebar.offsetHeight}px`;
      main.style.overflowY = 'visible';
      return;
    }
    main.classList.add('archive-equal-main');
    main.style.height = `${sidebar.offsetHeight}px`;
    main.style.overflowY = 'auto';
  };
  const schedule = () => {
    if (!frame) frame = requestAnimationFrame(update);
  };
  const observer = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(schedule);
  observer?.observe(sidebar);
  observer?.observe(sidebar.parentElement);
  window.addEventListener('resize', schedule, {
    passive: true,
  });
  update();
  return () => {
    cancelAnimationFrame(frame);
    observer?.disconnect();
    window.removeEventListener('resize', schedule);
    reset();
  };
}
