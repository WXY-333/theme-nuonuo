const clean = v => typeof v === 'string' ? v.trim() : '';
export function safeAvatar(value) {
  try { const u = new URL(clean(value), location.origin); return clean(value) && /^https?:$/.test(u.protocol) && !u.username && !u.password ? u.href : ''; } catch { return ''; }
}
let configPromise;
export function loadAvatarConfig() {
  if (!configPromise) configPromise = (async () => {
    const next = [...document.scripts].some(n => /PluginCommentNext|comment-next/i.test(n.src));
    const endpoint = next ? '/apis/api.commentnext.xhhao.com/v1alpha1/config' : '/apis/api.commentwidget.halo.run/v1alpha1/config';
    const c = new AbortController(), timer = setTimeout(() => c.abort(), 5000);
    try { const r = await fetch(endpoint, {signal:c.signal,credentials:'same-origin',headers:{Accept:'application/json'}}); if (!r.ok) return null; const data = await r.json(); return {next, avatar:data.avatar || {}}; } catch { return null; } finally { clearTimeout(timer); }
  })();
  return configPromise;
}
function serviceAvatar(owner = {}, specOwner = {}, config) {
  const settings=config?.avatar || {};
  const provider=config?.next ? settings.service : settings.provider;
  const template=clean(config?.next ? settings.urlTemplate : settings.providerMirror);
  const hash=clean(specOwner?.annotations?.['email-hash']);
  const seed=hash || clean(owner?.displayName) || clean(specOwner?.displayName) || 'anonymous';
  try {
    if (provider==='custom' && template) {
      if (/\{(?:hash|seed)\}/.test(template)) return safeAvatar(template.replace(/\{(?:hash|seed)\}/g,encodeURIComponent(seed)));
      const url=new URL(template,location.origin);url.searchParams.set('_avatar',seed);return safeAvatar(url.href);
    }
    if (provider==='gravatar' && hash) return safeAvatar((template || 'https://gravatar.com').replace(/\/+$/,'')+'/avatar/'+encodeURIComponent(hash)+'?s=80&d=404');
  } catch {}
  return '';
}
export function resolveCommentAvatar(owner = {}, specOwner = {}, config) {
  const annotations = specOwner?.annotations || {}, direct = safeAvatar(owner?.avatar) || safeAvatar(annotations.avatar);
  const hash = clean(annotations['email-hash']), anonymous = (owner?.kind || specOwner?.kind) === 'Email';
  const a = config?.avatar || {};
  const policy = config?.next ? a.audience : a.policy;
  const applies = policy === 'all' || policy === 'allUser' || ((policy === 'missing' || policy === 'noAvatarUser') && (anonymous || !direct)) || ((!policy || policy === 'anonymous' || policy === 'anonymousUser') && anonymous);
  const enabled = config?.next ? a.service && a.service !== 'default' : a.enable === true;
  if (enabled && applies) {
    const configured=serviceAvatar(owner,specOwner,config);if(configured)return configured;
  }
  return direct || (hash ? 'https://weavatar.com/avatar/'+encodeURIComponent(hash)+'?s=80&d=404' : '');
}
export function commentAvatarCandidates(value, config) {
  let primary = typeof value === 'string' ? safeAvatar(value) : resolveCommentAvatar(value?.owner,value?.specOwner,config);
  const weavatar = /^https?:\/\/weavatar\.com\/avatar\/([^?]+)/i.exec(primary);
  if (weavatar) { const url=new URL(primary);url.searchParams.set('d','404');primary=url.href; }
  const seed = weavatar?.[1] || clean(value?.owner?.displayName) || clean(value?.specOwner?.displayName) || primary || 'anonymous';
  const pool = config?.next && Array.isArray(config.avatar?.fallbackAvatars) ? config.avatar.fallbackAvatars.map(item=>safeAvatar(item?.url)).filter(Boolean) : [];
  let hash=2166136261;
  for (const char of seed.trim().toLowerCase()) hash=Math.imul(hash^(char.codePointAt(0)||0),16777619);
  const fallback=pool.length?pool[(hash>>>0)%pool.length]:'';
  if (config && !config.next) {
    const settings=config.avatar || {}, owner=value?.owner || {}, specOwner=value?.specOwner || {};
    const anonymous=(owner.kind || specOwner.kind)==='Email';
    const policy=settings.policy || 'anonymousUser';
    // A failed original image is also a missing avatar under the noAvatarUser policy.
    const applies=settings.enable===true && (policy==='allUser' || policy==='noAvatarUser' || (policy==='anonymousUser' && anonymous));
    const configured=applies?serviceAvatar(owner,specOwner,config):'';
    const direct=safeAvatar(owner.avatar)||safeAvatar(specOwner.annotations?.avatar);
    return [...new Set([primary,configured,direct].filter(Boolean))];
  }
  return [...new Set([primary,fallback].filter(Boolean))];
}
export function createUseCommentAvatar(React) {
  return function useCommentAvatar(value) {
    const [config,setConfig] = React.useState(null);
    React.useEffect(() => { let active=true;loadAvatarConfig().then(c=>{if(active)setConfig(c)});return()=>{active=false}; },[]);
    return commentAvatarCandidates(value,config);
  };
}
