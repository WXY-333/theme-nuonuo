// SPDX-License-Identifier: GPL-3.0-only
export function contentLanguage() {
  return typeof window === 'undefined'
    ? ''
    : String(window.__SERENITY_HALO__?.site?.language || '').trim();
}

// Keep language in the URL so request deduplication and caches remain language-specific.
export function withContentLanguage(input, language = contentLanguage()) {
  if (!language) return input;
  const base = typeof window === 'undefined' ? 'http://localhost' : window.location.origin;
  const url = new URL(input, base);
  if (url.origin !== base || url.searchParams.has('language')) return input;
  url.searchParams.set('language', language);
  return url.pathname + url.search + url.hash;
}

export function siteLogoUrl(site, dark = false) {
  const light = site?.logo?.trim() || '';
  return dark ? site?.darkLogo?.trim() || light : light || site?.darkLogo?.trim() || '';
}
