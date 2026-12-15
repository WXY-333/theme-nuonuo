// SPDX-License-Identifier: GPL-3.0-only
const clean = (value) => (typeof value === 'string' ? value.trim() : '');
export function safeAvatar(value) {
  try {
    const text = clean(value),
      url = new URL(text, location.origin);
    return text && /^https?:$/.test(url.protocol) && !url.username && !url.password ? url.href : '';
  } catch {
    return '';
  }
}
const configEndpoints = [
  {
    next: true,
    endpoint: '/apis/api.commentnext.xhhao.com/v1alpha1/config',
  },
  {
    next: false,
    endpoint: '/apis/api.commentwidget.halo.run/v1alpha1/config',
  },
];
let configPromise;
export function loadAvatarConfig() {
  if (!configPromise)
    configPromise = (async () => {
      const paths = [...document.querySelectorAll('script[src],link[href]')].map(
        (node) => node.src || node.href || '',
      );
      const preferNext = paths.some((path) => /PluginCommentNext|comment-next/i.test(path));
      const preferWidget = paths.some((path) => /PluginCommentWidget|comment-widget/i.test(path));
      const endpoints =
        preferWidget && !preferNext ? [...configEndpoints].reverse() : configEndpoints;
      for (const item of endpoints) {
        const controller = new AbortController(),
          timer = setTimeout(() => controller.abort(), 4000);
        try {
          const response = await fetch(item.endpoint, {
            signal: controller.signal,
            credentials: 'same-origin',
            headers: {
              Accept: 'application/json',
            },
          });
          if (!response.ok) continue;
          const data = await response.json();
          if (data && data.avatar && typeof data.avatar === 'object' && !Array.isArray(data.avatar))
            return {
              next: item.next,
              avatar: data.avatar,
            };
        } catch {
        } finally {
          clearTimeout(timer);
        }
      }
      return null;
    })().then((config) => {
      if (!config) configPromise = undefined;
      return config;
    });
  return configPromise;
}
function details(value) {
  const owner = value?.owner || {},
    specOwner = value?.specOwner || value?.spec?.owner || {};
  const direct = safeAvatar(owner.avatar) || safeAvatar(specOwner.annotations?.avatar);
  const hash = clean(specOwner.annotations?.['email-hash']);
  const anonymous = (owner.kind || specOwner.kind) === 'Email';
  return {
    owner,
    specOwner,
    direct,
    hash,
    anonymous,
  };
}
function serviceAvatar(info, config) {
  const settings = config?.avatar || {};
  const provider = config?.next ? settings.service : settings.provider;
  const template = clean(config?.next ? settings.urlTemplate : settings.providerMirror);
  const seed =
    info.hash || clean(info.owner.displayName) || clean(info.specOwner.displayName) || 'anonymous';
  try {
    if (provider === 'custom' && template) {
      if (/\{(?:hash|seed)\}/.test(template))
        return safeAvatar(template.replace(/\{(?:hash|seed)\}/g, encodeURIComponent(seed)));
      const url = new URL(template, location.origin);
      url.searchParams.set('_avatar', seed);
      return safeAvatar(url.href);
    }
    if (provider === 'gravatar' && info.hash)
      return safeAvatar(
        (template || 'https://gravatar.com').replace(/\/+$/, '') +
          '/avatar/' +
          encodeURIComponent(info.hash) +
          '?s=80&d=404',
      );
  } catch {}
  return '';
}
function policyApplies(info, config, failed = false) {
  const settings = config?.avatar || {};
  if (!config?.next && settings.enable !== true) return false;
  const service = config?.next ? settings.service : settings.provider;
  if (service !== 'custom' && service !== 'gravatar') return false;
  const policy = config.next
    ? settings.audience || 'anonymous'
    : settings.policy || 'anonymousUser';
  if (policy === 'all' || policy === 'allUser') return true;
  if (policy === 'missing' || policy === 'noAvatarUser')
    return info.anonymous || !info.direct || failed;
  return (policy === 'anonymous' || policy === 'anonymousUser') && info.anonymous;
}
export function resolveCommentAvatar(owner = {}, specOwner = {}, config, options = {}) {
  const info = details({
    owner,
    specOwner,
  });
  if (policyApplies(info, config)) {
    const configured = serviceAvatar(info, config);
    if (configured) return configured;
  }
  if (info.direct) return info.direct;
  if (
    config?.next &&
    (!config.avatar?.service || config.avatar.service === 'default') &&
    options.allowWeAvatar === true &&
    info.hash
  ) {
    return 'https://weavatar.com/avatar/' + encodeURIComponent(info.hash) + '?s=80&d=404';
  }
  return '';
}
function seedNumber(value) {
  let number = 2166136261;
  for (const char of value.trim().toLowerCase())
    number = Math.imul(number ^ char.codePointAt(0), 16777619);
  return number >>> 0;
}
export function localCommentAvatar(seed) {
  const number = seedNumber(seed || 'anonymous'),
    hue = number % 360;
  const cells = [];
  for (let row = 0; row < 4; row++)
    for (let column = 0; column < 2; column++) {
      if ((number >>> (row * 2 + column)) & 1) {
        for (const x of [column + 1, 4 - column])
          cells.push(`<rect x="${x}" y="${row + 1}" width="1" height="1" rx=".15"/>`);
      }
    }
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 6 6"><rect width="6" height="6" rx="1" fill="hsl(${hue} 45% 94%)"/><g fill="hsl(${hue} 60% 40%)"><circle cx="3" cy="3" r=".45"/>${cells.join('')}</g></svg>`;
  return 'data:image/svg+xml,' + encodeURIComponent(svg);
}
export function commentAvatarCandidates(value, config, options = {}) {
  const info = details(value);
  let primary =
    typeof value === 'string'
      ? safeAvatar(value)
      : resolveCommentAvatar(info.owner, info.specOwner, config, options);
  const weavatar = /^https?:\/\/weavatar\.com\/avatar\/([^?]+)/i.exec(primary);
  if (weavatar) {
    const url = new URL(primary);
    url.searchParams.set('d', '404');
    primary = url.href;
  }
  const configured =
    typeof value !== 'string' && policyApplies(info, config, true)
      ? serviceAvatar(info, config)
      : '';
  const candidates = [primary, configured, info.direct];
  if (config?.next) {
    const seed =
      weavatar?.[1] ||
      info.hash ||
      clean(info.owner.displayName) ||
      clean(info.specOwner.displayName) ||
      primary ||
      'anonymous';
    const pool = Array.isArray(config.avatar?.fallbackAvatars)
      ? config.avatar.fallbackAvatars
          .map((entry) => safeAvatar((entry?.realNode ?? entry)?.url))
          .filter(Boolean)
      : [];
    if (pool.length) candidates.push(pool[seedNumber(seed) % pool.length]);
    candidates.push(localCommentAvatar(seed));
  }
  return [...new Set(candidates.filter(Boolean))];
}
export function createUseCommentAvatar(React) {
  return function useCommentAvatar(value) {
    const [config, setConfig] = React.useState(null);
    React.useEffect(() => {
      let active = true;
      loadAvatarConfig().then((result) => {
        if (active) setConfig(result);
      });
      return () => {
        active = false;
      };
    }, []);
    const allowWeAvatar =
      globalThis.window?.__SERENITY_HALO__?.theme?.commentAvatarAllowWeAvatar === true;
    return commentAvatarCandidates(value, config, {
      allowWeAvatar,
    });
  };
}
