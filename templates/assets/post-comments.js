const assets = new Map();
const commentAsset = value => /\/plugins\/[^/]*comment[^/]*\/.*\.(js|css)(?:[?#]|$)/i.test(value);

export function rememberCommentAssets(doc) {
  for (const node of doc.querySelectorAll('script[src],link[rel="stylesheet"][href]')) {
    const path = node.getAttribute(node.tagName === 'SCRIPT' ? 'src' : 'href');
    if (!path || !commentAsset(path)) continue;
    const url = new URL(path, location.href);
    if (url.origin === location.origin) assets.set(url.href, {tag: node.tagName, type: node.getAttribute('type') || '', url: url.href});
  }
}

export function mountPostComments(host, post) {
  const source = document.getElementById('halo-post-comment-source');
  if (!host || !source) return;
  if (source.dataset.subjectName && source.dataset.subjectName !== post.id) return;
  // Do not consume the source: StrictMode and reopening an article both mount twice.
  const wrapper = source.querySelector('[id^="comment-content-"]');
  host.replaceChildren();
  if (wrapper) host.append(document.importNode(wrapper, true));
  else for (const child of source.children) if (child.tagName !== 'SCRIPT') host.append(document.importNode(child, true));
  rememberCommentAssets(document);
  for (const asset of assets.values()) {
    const exists = asset.tag === 'SCRIPT' ? [...document.scripts].some(node => node.src === asset.url) : [...document.querySelectorAll('link[href]')].some(node => node.href === asset.url);
    if (exists) continue;
    const node = document.createElement(asset.tag === 'SCRIPT' ? 'script' : 'link');
    if (asset.tag === 'SCRIPT') { node.src = asset.url; if (asset.type) node.type = asset.type; }
    else { node.rel = 'stylesheet'; node.href = asset.url; }
    node.addEventListener('error', () => node.remove(), {once: true});
    document.head.append(node);
  }
  const scripts = [];
  for (const original of source.querySelectorAll('script:not([src])')) {
    const node = document.createElement('script');
    if (original.type) node.type = original.type;
    node.textContent = original.textContent;
    document.head.append(node); scripts.push(node);
  }
  return () => { scripts.forEach(node => node.remove()); host.replaceChildren(); };
}
