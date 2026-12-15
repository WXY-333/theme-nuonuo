// SPDX-License-Identifier: GPL-3.0-only
function decorateSearch(modal, form) {
  const dark = !!document.querySelector('.theme.dark,html.dark,body.dark');
  const values = {
    'primary-color': '#f43f70',
    'base-bg-color': dark ? '#0f172a' : '#fffafd',
    'modal-bg-color': dark ? '#0f172a' : '#fffafd',
    'content-color': dark ? '#fce7f3' : '#1e293b',
    'muted-color': dark ? '#cbd5e1' : '#64748b',
    'hit-bg-color': dark ? '#1e293b' : '#fff',
    'divider-color': dark ? '#67405e' : '#fbcfe8',
    'modal-layer-color': 'rgba(30,41,59,.38)',
    'base-font-family': 'inherit',
    'base-rounded': '16px',
  };
  for (const [key, value] of Object.entries(values))
    modal.style.setProperty('--halo-search-widget-' + key, value);
  const install = (root, id, css) => {
    if (!root || root.getElementById(id)) return;
    const style = document.createElement('style');
    style.id = id;
    style.textContent = css;
    root.append(style);
  };
  install(
    modal.shadowRoot,
    'mochi-search-modal',
    `.modal__content{width:min(720px,calc(100vw - 36px))!important;max-height:80dvh!important;border:2px solid var(--halo-search-widget-content-color);border-radius:26px 16px 24px 18px!important;box-shadow:7px 7px #f472b6!important;overflow:hidden auto}.modal__wrapper{z-index:2147483000!important}.modal__layer{backdrop-filter:blur(3px)}@media(max-width:640px){.modal__content{max-height:85dvh!important;margin-top:20px!important;box-shadow:4px 4px #f472b6!important}}`,
  );
  install(
    form?.shadowRoot,
    'mochi-search-form',
    `form{margin:12px!important;border:2px solid #f9a8d4!important;border-radius:16px 11px 14px 12px!important;background:var(--halo-search-widget-hit-bg-color)}input{font-family:inherit!important;font-size:16px!important;color:var(--halo-search-widget-content-color)!important}li[data-index]{border:1px solid var(--halo-search-widget-divider-color);border-radius:17px 11px 15px 12px!important;margin-bottom:9px!important;box-shadow:2px 2px var(--halo-search-widget-divider-color)}h2{font-family:ui-serif,Georgia,serif!important;font-size:15px!important;font-weight:800!important;line-height:1.6!important}li p{font-size:13px!important;line-height:1.8!important;overflow-wrap:anywhere}mark{font-weight:800}kbd{border-radius:8px!important}div.sticky.bottom-0{border-top:1px dashed var(--halo-search-widget-divider-color)!important;font-size:12px}.text-primary{color:var(--halo-search-widget-primary-color)}`,
  );
}
export async function openHeaderSearch(keyword) {
  const term = String(keyword || '').trim();
  if (typeof window.SearchWidget?.open !== 'function') {
    window.alert(
      '\u641c\u7d22\u7ec4\u4ef6\u6682\u4e0d\u53ef\u7528\uff0c\u8bf7\u786e\u8ba4 Halo \u641c\u7d22\u7ec4\u4ef6\u63d2\u4ef6\u5df2\u5b89\u88c5\u5e76\u542f\u7528\uff0c\u6216\u7a0d\u540e\u91cd\u8bd5\u3002',
    );
    return false;
  }
  window.SearchWidget.open();

  // The official widget renders its modal and search form in nested shadow roots.
  for (let attempt = 0; attempt < 30; attempt++) {
    const modal = document.querySelector('search-modal');
    const form = modal?.shadowRoot?.querySelector('search-form');
    const input = form?.shadowRoot?.querySelector('input');
    if (modal) decorateSearch(modal, form);
    if (input) {
      if (term) {
        input.value = term;
        input.dispatchEvent(
          new Event('input', {
            bubbles: true,
            composed: true,
          }),
        );
      }
      input.focus();
      return true;
    }
    await new Promise((resolve) => setTimeout(resolve, 50));
  }
  return true;
}
