import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { spawn } from 'node:child_process';
import assert from 'node:assert/strict';
const root = process.cwd(),
  requests = [],
  errors = [],
  resourceUrls = [];
let translationMode = 'success';
const translationRequests = [];
const assetDirectory = path.join(root, 'dist/theme-nuonuo/templates/assets');
const assetManifest = JSON.parse(
  fs.readFileSync(path.join(assetDirectory, 'manifest.json'), 'utf8'),
);
const mainEntry = assetManifest['src/main.jsx'];
const baseBootstrap = JSON.parse(
  fs.readFileSync(path.join(root, 'tests/fixtures/bootstrap.json'), 'utf8'),
);
const pause = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const post = (i) => ({
  metadata: {
    name: `post-${i}`,
  },
  spec: {
    title: `Post ${i}`,
    publishTime: i < 10 ? '2026-12-15T01:00:00Z' : '2025-12-15T01:00:00Z',
    cover: '/upload/sample.webp',
    allowComment: false,
  },
  status: {
    excerpt: `Excerpt ${i}`,
    permalink: `/archives/post-${i}`,
  },
  categories: [
    {
      metadata: {
        name: 'category-a',
      },
      spec: {
        displayName: 'Category A',
      },
    },
  ],
  tags: [],
  stats: {
    visit: i,
  },
});
const list = (page = 1, size = 12, total = 1002, mapper = post) => ({
  page,
  size,
  total,
  totalPages: Math.ceil(total / size),
  hasNext: page * size < total,
  hasPrevious: page > 1,
  items: Array.from(
    {
      length: Math.min(size, Math.max(0, total - (page - 1) * size)),
    },
    (_, i) => mapper((page - 1) * size + i),
  ),
});
const moment = (i) => ({
  metadata: {
    name: `moment-${i}`,
  },
  spec: {
    releaseTime: '2026-12-15T01:00:00Z',
    content: {
      html: `Moment ${i}`,
    },
    tags: [],
  },
});
const photo = (i) => ({
  metadata: {
    name: `photo-${i}`,
    creationTimestamp: '2026-12-15T01:00:00Z',
  },
  spec: {
    url: '/sample.svg',
    displayName: `Photo ${i}`,
    groupName: i < 25 ? 'album-b' : 'album-a',
  },
});
const routes = {
  '/': 'home',
  '/inkstream': 'articles',
  '/archives': 'archive',
  '/moments': 'moments',
  '/photos': 'gallery',
  '/atlas': 'index',
  '/daybook': 'life',
  '/projects': 'tools',
  '/links': 'links',
  '/about': 'about',
  '/watchlist': 'series',
  '/custom-one': 'page',
  '/custom-two': 'page',
  '/custom-three': 'page',
};
let origin = '';
function htmlFor(url) {
  const route =
    (/^\/page\/\d+$/.test(url.pathname)
      ? 'home'
      : /^\/archives\/page\/\d+$/.test(url.pathname)
        ? 'archive'
        : routes[url.pathname]) || (url.pathname.startsWith('/archives/post-') ? 'post' : null);
  if (!route) return null;
  const data = structuredClone(baseBootstrap);
  if (url.searchParams.has('wallpaperControls'))
    data.theme.wallpaperMedia = {
      realNode: { opacity: 60, blur: 4, shade: 40, outerOpacity: 50, outerBlur: 9 },
    };
  data.route = route;
  if (url.searchParams.has('desktopMenus')) {
    const item = (id, label, href, children = []) => ({
      metadata: { name: id },
      status: { displayName: label, href: href + '?desktopMenus=1' },
      children,
    });
    data.menus = [
      item('home', '??', '/'),
      item('articles', '??', '/archives', [item('archive', '??', '/archives')]),
      item('projects', '???', '/projects', [
        item('custom-one', '????', '/custom-one'),
        item('custom-two', 'AI?????', '/custom-two'),
        item('custom-three', 'WAAM', '/custom-three'),
      ]),
    ];
    if (route === 'page')
      data.primary = {
        metadata: { name: url.pathname.slice(1) },
        spec: { title: 'Custom page' },
        content: { content: '<p>Custom page body</p>' },
      };
  }

  const page = Math.max(
    1,
    Number(url.searchParams.get('page')) || Number(url.pathname.match(/\/page\/(\d+)$/)?.[1]) || 1,
  );
  if (['home', 'articles', 'index'].includes(route)) data.listing = list(page);
  if (route === 'archive') {
    const batch = list(page, 10, 36),
      groups = new Map();
    for (const post of batch.items) {
      const year = post.spec.publishTime.slice(0, 4);
      if (!groups.has(year)) groups.set(year, []);
      groups.get(year).push(post);
    }
    data.listing = {
      ...batch,
      items: [...groups].map(([year, posts]) => ({
        year,
        months: [
          {
            month: '12',
            posts,
          },
        ],
      })),
    };
  }
  if (route === 'moments') data.moments = list(page, 4, 1002, moment);
  if (route === 'gallery') {
    data.selectedPhotoGroup = url.searchParams.get('photoGroup');
    const selected = data.selectedPhotoGroup;
    data.photoPage = list(
      page,
      12,
      selected === 'album-b' ? 25 : selected === 'album-a' ? 977 : selected === 'empty' ? 0 : 1002,
      (i) => {
        const item = photo(i);
        if (selected) item.spec.groupName = selected;
        return item;
      },
    );
  }
  if (route === 'gallery' && url.searchParams.has('imageTest')) {
    data.photoPage.items.forEach((item, i) => {
      item.spec.url = '/upload/image-test-' + i + '.webp';
    });
  }
  if (route === 'post') {
    const n = Number(url.pathname.split('-').at(-1));
    data.primary = {
      ...post(n),
      content: {
        content: '<h1>Article detail</h1><p>Only the current article body</p>',
      },
    };
    data.posts = list(1, 7).items;
    if (url.searchParams.has('tableTest')) {
      data.primary.spec.title =
        '用 XIAO ESP32-S3 Sense + 3D打印，从零手搓一个智能自行车尾灯（阶段性总结）';
      data.theme.postContentOrder = [{ component: 'copyright' }];
      data.theme.postLicenseName = 'CC BY-NC-SA 4.0';
      data.theme.postCopyrightStatement = '转载请注明出处。';
      data.primary.content.content += fs.readFileSync(
        path.join(root, 'tests/fixtures/article-table.html'),
        'utf8',
      );
    }
  }
  if (data.categories)
    data.categories = [
      {
        metadata: {
          name: 'category-a',
        },
        spec: {
          displayName: 'Category A',
        },
        status: {
          permalink: '/categories/category-a',
        },
        postCount: 1002,
      },
    ];
  if (data.tags) data.tags = [];
  if (route === 'about') {
    data.theme.profileShowSteam = false;
    data.theme.profileTimelineBanner =
      url.searchParams.get('banner') === 'custom'
        ? {
            bannerImage: '/sample.svg',
          }
        : {};
    data.theme.profileTimelineItems = [
      {
        type: 'site',
        time: '2025.01',
        title: 'First entry',
        description: 'Start',
      },
      {
        type: 'journey',
        time: '2026.12',
        title: 'Current entry',
        description: 'Now',
      },
    ];
  }
  data.site.url = origin;
  if (url.searchParams.has('translationTest') || url.searchParams.has('translationDefault')) {
    data.theme.headerBrand = {
      languageSwitcherEnabled: true,
      languageSwitcherDefault: url.searchParams.has('translationDefault') ? 'korean' : 'original',
    };
  }
  if (url.searchParams.has('hideLogin'))
    data.theme.headerBrand = { ...data.theme.headerBrand, hideLoginButton: true };
  if (url.searchParams.has('signedIn')) data.auth = { authenticated: true, username: 'test-user' };
  if (url.searchParams.has('noTranslation'))
    data.theme.headerBrand = { languageSwitcherEnabled: false };
  if (url.searchParams.has('mobileNavigation')) {
    const menu = (name, label, href, children = []) => ({
      metadata: { name },
      status: { displayName: label, href },
      children,
    });
    data.menus = [
      menu('nav-home', '首页', '/?mobileNavigation=1'),
      menu('nav-archive', '文章', '/archives?mobileNavigation=1', [
        menu('sub-archive', '时间归档', '/archives?mobileNavigation=1'),
        menu('sub-moments', '生活瞬间', '/moments?mobileNavigation=1'),
      ]),
      menu('nav-moments', '瞬间', '/moments?mobileNavigation=1'),
      menu('nav-projects', '项目', '/projects?mobileNavigation=1', [
        menu('sub-gallery', '相册', '/photos?mobileNavigation=1'),
        menu('sub-about', '关于我', '/about?mobileNavigation=1'),
      ]),
      menu('nav-gallery', '相册', '/photos?mobileNavigation=1'),
      menu('nav-about', '关于', '/about?mobileNavigation=1'),
    ];
    if (url.searchParams.get('mobileNavigation') === 'long')
      data.menus[1].children = Array.from({ length: 40 }, (_, i) =>
        menu('child-' + i, '长菜单项目 ' + i, '/about?mobileNavigation=long'),
      );
    data.theme.headerBrand = {
      ...data.theme.headerBrand,
      title: 'Wangxinyang',
      badge: 'PRO · 心语',
      languageSwitcherEnabled: true,
    };
  }
  if (url.searchParams.has('halo228')) {
    data.site.language = url.searchParams.get('language') || 'zh-CN';
    data.site.logo = '/upload/light-logo.webp';
    data.site.darkLogo = '/upload/dark-logo.webp';
  }
  data.theme.homeSidebarOrder = url.searchParams.has('halo228')
    ? [{ component: 'profile', enabled: true }]
    : [];
  data.theme.articlesSidebarOrder = [];
  data.theme.weatherEnabled = false;
  if (route === 'home' && url.searchParams.has('polaroid'))
    data.theme.heroPolaroid = {
      realNode: {
        image: url.searchParams.get('polaroid') === 'custom' ? '/sample.svg' : '',
        caption: 'Configured photo',
      },
    };
  if (route === 'tools')
    data.theme.projectItems = [
      {
        name: 'Hover regression',
        description: 'Local project fixture',
        type: 'PROJECT',
        tags: 'React',
      },
    ];
  const pageEntry = url.searchParams.has('staleEntry')
    ? { file: 'main-DnN_t4n6.js', css: ['main-B2C3uQhA.css'] }
    : mainEntry;
  return `<!doctype html><html><head><title>${route} test</title><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><link rel="stylesheet" href="/themes/theme-nuonuo/assets/${pageEntry.css[0]}"><link rel="stylesheet" href="/themes/theme-nuonuo/assets/${assetManifest['src/styles/image-loading.css'].file}"><link rel="stylesheet" href="/themes/theme-nuonuo/assets/${assetManifest['src/styles/links-performance.css'].file}"><script>window.__SERENITY_HALO__=${JSON.stringify(data).replaceAll('<', '\\u003c')};</script></head><body><div id="root"></div><script type="module" src="/themes/theme-nuonuo/assets/${pageEntry.file}"></script></body></html>`;
}
const server = http.createServer((req, res) => {
  const url = new URL(req.url, origin || 'http://127.0.0.1');
  requests.push(url.pathname + url.search);
  if (url.pathname === '/_roaming-test/catalog') {
    res.writeHead(200, { 'content-type': 'application/json' });
    res.end(
      JSON.stringify({
        available: true,
        activeTheme: 'theme-nuonuo',
        themes: [
          { themeName: 'theme-nuonuo', installed: true, ready: true, displayName: 'Nuonuo' },
          { themeName: 'theme-fixture', installed: true, ready: true, displayName: 'Fixture' },
          ...(url.searchParams.has('long')
            ? Array.from({ length: 20 }, (_, i) => ({
                themeName: 'theme-long-' + i,
                displayName: 'Theme ' + i,
                installed: true,
                ready: true,
              }))
            : []),
        ],
      }),
    );
    return;
  }
  if (url.pathname.startsWith('/_roaming-test/')) {
    const name = path.basename(url.pathname);
    const file =
      process.env.THEME_ROAMING_ASSET_DIR && path.join(process.env.THEME_ROAMING_ASSET_DIR, name);
    if (!file || !fs.existsSync(file)) {
      res.writeHead(404);
      res.end();
      return;
    }
    res.writeHead(200, { 'content-type': name.endsWith('.js') ? 'text/javascript' : 'text/css' });
    res.end(fs.readFileSync(file));
    return;
  }

  if (url.pathname === '/bangumis' && url.searchParams.has('mochi-data')) {
    res.writeHead(200, { 'content-type': 'text/html; charset=utf-8' });
    res.end(
      '<script id="serenity-bangumi-data" type="application/json">' +
        JSON.stringify({
          page: 1,
          size: 8,
          total: 1,
          status: 0,
          typeNum: 1,
          items: [
            {
              metadata: { name: 'anime-test' },
              spec: {
                title: 'Anime detail',
                des: 'Anime description',
                area: 'Japan',
                type: 'Anime',
                url: 'https://www.bilibili.com/bangumi/media/md123',
                score: '9.7',
              },
            },
          ],
        }) +
        '</script>',
    );
    return;
  }
  if (url.pathname.startsWith('/themes/theme-nuonuo/assets/')) {
    const name = path.basename(url.pathname),
      file = path.join(assetDirectory, name);
    if (!fs.existsSync(file)) {
      res.writeHead(404);
      res.end();
      return;
    }
    const type = name.endsWith('.js')
      ? 'text/javascript'
      : name.endsWith('.css')
        ? 'text/css'
        : name.endsWith('.svg')
          ? 'image/svg+xml'
          : name.endsWith('.webp')
            ? 'image/webp'
            : 'application/octet-stream';
    res.writeHead(200, {
      'content-type': type,
    });
    fs.createReadStream(file).pipe(res);
    return;
  }
  if (url.pathname === '/apis/api.photo.halo.run/v1alpha1/photos') {
    if (url.searchParams.has('sort')) {
      res.writeHead(500);
      res.end('Unsupported sort');
      return;
    }
    const group = url.searchParams.get('group');
    res.writeHead(200, { 'content-type': 'application/json' });
    res.end(
      JSON.stringify(
        list(Number(url.searchParams.get('page')), 12, group === 'album-a' ? 977 : 25, (i) => {
          const item = photo(i);
          item.spec.groupName = group;
          return item;
        }),
      ),
    );
    return;
  }
  if (url.pathname === '/apis/api.photo.halo.run/v1alpha1/photogroups') {
    res.writeHead(200, { 'content-type': 'application/json' });
    res.end(
      JSON.stringify([
        {
          metadata: { name: 'album-a' },
          spec: { displayName: '风景', priority: 4 },
          status: { photoCount: 977 },
        },
        {
          metadata: { name: 'album-b' },
          spec: { displayName: '生活里的小片段', priority: 2 },
          status: { photoCount: 25 },
        },
        {
          metadata: { name: 'empty' },
          spec: { displayName: '待记录', priority: 0 },
          status: { photoCount: 0 },
        },
      ]),
    );
    return;
  }
  if (url.pathname === '/apis/api.content.halo.run/v1alpha1/posts') {
    res.writeHead(200, {
      'content-type': 'application/json',
    });
    res.end(
      JSON.stringify(
        list(Number(url.searchParams.get('page')), Number(url.searchParams.get('size'))),
      ),
    );
    return;
  }
  if (url.pathname.endsWith('/navigation')) {
    res.writeHead(200, {
      'content-type': 'application/json',
    });
    res.end(
      JSON.stringify({
        current: post(1),
        previous: post(0),
        next: post(2),
      }),
    );
    return;
  }
  if (url.pathname === '/apis/api.storage.halo.run/v1alpha1/thumbnails/-/via-uri') {
    const uri = url.searchParams.get('uri');
    if (uri === '/upload/failure.webp') {
      res.writeHead(404);
      res.end();
      return;
    }
    const finish = () => {
      res.writeHead(200, { 'content-type': 'image/webp' });
      res.end(fs.readFileSync(path.join(assetDirectory, 'default-wallpaper-960.webp')));
    };
    setTimeout(finish, uri?.includes('image-test-0.') ? 1800 : 40);
    return;
  }
  if (url.pathname.startsWith('/upload/') && url.pathname.endsWith('.webp')) {
    res.writeHead(200, { 'content-type': 'image/webp' });
    res.end(fs.readFileSync(path.join(assetDirectory, 'default-wallpaper.webp')));
    return;
  }
  if (url.pathname === '/sample.svg') {
    if (url.searchParams.has('imageTest')) {
      res.writeHead(200, { 'content-type': 'image/webp' });
      setTimeout(
        () => res.end(fs.readFileSync(path.join(assetDirectory, 'default-wallpaper.webp'))),
        url.searchParams.get('imageTest') === '0' ? 1800 : 40,
      );
      return;
    }

    res.writeHead(200, {
      'content-type': 'image/svg+xml',
    });
    const finish = () =>
      res.end(
        '<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100"><rect width="100" height="100" fill="pink"/></svg>',
      );
    if (url.searchParams.has('imageTest'))
      setTimeout(finish, url.searchParams.get('imageTest') === '0' ? 1800 : 40);
    else finish();
    return;
  }
  const html = htmlFor(url);
  if (html) {
    res.writeHead(200, {
      'content-type': 'text/html; charset=utf-8',
    });
    res.end(html);
    return;
  }
  res.writeHead(404, {
    'content-type': 'application/json',
  });
  res.end('{}');
});
await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
origin = `http://127.0.0.1:${server.address().port}`;
const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'nuonuo-browser-check-'));
const candidates = [
  process.env.CHROME_BIN,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  '/usr/bin/chromium',
  '/usr/bin/chromium-browser',
  '/usr/bin/google-chrome',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
];
const browser = candidates.find((file) => file && fs.existsSync(file));
if (!browser) throw new Error('Chrome/Chromium unavailable; set CHROME_BIN.');
console.log('Launching browser check:', browser);
const chrome = spawn(
  browser,
  [
    '--headless=new',
    '--disable-gpu',
    '--no-first-run',
    '--no-default-browser-check',
    '--remote-debugging-port=0',
    `--user-data-dir=${profile}`,
  ],
  {
    windowsHide: true,
    stdio: 'ignore',
  },
);
let socket,
  serial = 0;
const waiting = new Map();
function send(method, params = {}) {
  return new Promise((resolve, reject) => {
    if (socket?.readyState !== 1) {
      reject(new Error(`CDP disconnected before ${method}`));
      return;
    }
    const id = ++serial;
    const timer = setTimeout(() => {
      waiting.delete(id);
      reject(new Error(`CDP timeout: ${method}`));
    }, 10000);
    waiting.set(id, {
      resolve: (value) => {
        clearTimeout(timer);
        resolve(value);
      },
      reject: (error) => {
        clearTimeout(timer);
        reject(error);
      },
    });
    socket.send(JSON.stringify({ id, method, params }));
  });
}
async function evaluate(expression) {
  const response = await send('Runtime.evaluate', {
    expression,
    awaitPromise: true,
    returnByValue: true,
  });
  if (response.exceptionDetails)
    throw new Error(
      response.exceptionDetails.exception?.description || response.exceptionDetails.text,
    );
  return response.result?.value;
}
async function until(expression) {
  for (let i = 0; i < 80; i++) {
    if (await evaluate(expression)) return;
    await pause(100);
  }
  throw new Error('Browser timeout: ' + expression + ' errors: ' + errors.join(';'));
}
async function navigate(pathname) {
  await evaluate(
    `(()=>{const a=document.createElement('a');a.href=${JSON.stringify(pathname)};a.textContent='test navigation';document.body.appendChild(a);a.click();a.remove();})()`,
  );
}
try {
  let debugPort;
  for (let i = 0; i < 120; i++) {
    try {
      debugPort = Number(
        fs.readFileSync(path.join(profile, 'DevToolsActivePort'), 'utf8').split('\n')[0],
      );
      break;
    } catch {
      await pause(100);
    }
  }
  if (!debugPort) throw new Error('Headless Chrome did not expose its debugging port');
  const tabs = await (
    await fetch(`http://127.0.0.1:${debugPort}/json/list`, { signal: AbortSignal.timeout(5000) })
  ).json();
  const tab = tabs.find((t) => t.type === 'page');
  socket = new WebSocket(tab.webSocketDebuggerUrl);
  await new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error('CDP connection timeout')), 10000);
    socket.addEventListener(
      'close',
      () => {
        clearTimeout(timer);
        reject(new Error('Browser disconnected while connecting'));
      },
      { once: true },
    );
    socket.addEventListener(
      'open',
      () => {
        clearTimeout(timer);
        resolve();
      },
      {
        once: true,
      },
    );
    socket.addEventListener('error', reject, {
      once: true,
    });
  });
  socket.addEventListener('close', () => {
    for (const pending of waiting.values()) pending.reject(new Error('Browser disconnected'));
    waiting.clear();
  });
  socket.addEventListener('message', (event) => {
    const message = JSON.parse(String(event.data));
    if (message.id) {
      const pending = waiting.get(message.id);
      waiting.delete(message.id);
      if (message.error) pending?.reject(new Error(message.error.message));
      else pending?.resolve(message.result);
    } else if (message.method === 'Runtime.consoleAPICalled') {
      const args = message.params.args.map((a) => a.value);
      if (args[0] === 'FEED' || args[0] === 'SET_PAGE' || message.params.type === 'error')
        console.log('BROWSER', ...args);
    } else if (message.method === 'Fetch.requestPaused') {
      const { requestId, request } = message.params;
      const isOptions = request.method === 'OPTIONS';
      if (!isOptions) translationRequests.push(request);
      const result = isOptions
        ? ''
        : JSON.stringify(
            JSON.parse(request.postData || '[]').map(() => ({
              translations: [{ text: 'English translation', to: 'en' }],
            })),
          );
      send('Fetch.fulfillRequest', {
        requestId,
        responseCode: isOptions ? 204 : translationMode === 'failure' ? 503 : 200,
        responseHeaders: [
          { name: 'Content-Type', value: 'application/json' },
          { name: 'Access-Control-Allow-Origin', value: '*' },
          { name: 'Access-Control-Allow-Methods', value: 'POST, OPTIONS' },
          { name: 'Access-Control-Allow-Headers', value: 'content-type' },
        ],
        body: Buffer.from(result).toString('base64'),
      }).catch((error) => errors.push(error.message));
    } else if (message.method === 'Network.requestWillBeSent') {
      resourceUrls.push(message.params.request.url);
    } else if (message.method === 'Runtime.exceptionThrown')
      errors.push(
        message.params.exceptionDetails.exception?.description ||
          message.params.exceptionDetails.text,
      );
  });
  const requested = process.argv[2] || 'all';
  for (const suite of requested === 'all'
    ? [
        'pagination',
        'halo228',
        'translation',
        'header-controls',
        'release-entry',
        'wallpaper-controls',
        'overlay',
        'mobile-article',
        'privacy',
        'appearance',
        'project-close',
        'bangumi-close',
        'gallery-close',
        'polaroid',
        'gallery-groups',
        'moment-comment',
        'page-images',
        'home-covers',
      ]
    : [requested]) {
    console.log('Running browser suite:', suite);
    errors.length = 0;
    resourceUrls.length = 0;
    if (suite === 'pagination') await runPagination();
    else if (suite === 'halo228') await runHalo228();
    else if (suite === 'translation') await runTranslation();
    else if (suite === 'theme-roaming') await runThemeRoaming();
    else if (suite === 'mobile-navigation') await runMobileNavigation();
    else if (suite === 'desktop-menus') await runDesktopMenus();
    else if (suite === 'header-controls') await runHeaderControls();
    else if (suite === 'release-entry') await runReleaseEntry();
    else if (suite === 'wallpaper-controls') await runWallpaperControls();
    else if (suite === 'overlay') await runOverlay();
    else if (suite === 'mobile-article') await runMobileArticle();
    else if (suite === 'privacy') await runPrivacy();
    else if (suite === 'appearance') await runAppearance();
    else if (suite === 'project-close') await runProjectClose();
    else if (suite === 'bangumi-close') await runBangumiClose();
    else if (suite === 'gallery-close') await runGalleryClose();
    else if (suite === 'polaroid') await runPolaroid();
    else if (suite === 'gallery-groups') await runGalleryGroups();
    else if (suite === 'moment-comment') await runMomentComment();
    else if (suite === 'page-images') await runPageImages();
    else if (suite === 'home-covers') await runHomeCovers();
    else throw new Error('Unknown browser suite: ' + suite);
  }
  console.log('PASS: built-asset browser suites completed.');
} catch (error) {
  console.error(error.stack);
  console.error('Recent requests:', requests.slice(-12));
  process.exitCode = 1;
} finally {
  if (socket?.readyState === 1) {
    try {
      await Promise.race([send('Browser.close'), pause(1000)]);
    } catch {}
    socket.close();
  }
  chrome.kill();
  server.closeAllConnections();
  server.close();
}
async function runTranslation() {
  await send('Runtime.enable');
  await send('Page.enable');
  await send('Network.enable');
  await send('Fetch.enable', {
    patterns: [
      { urlPattern: '*://edge.microsoft.com/translate/translatetext*', requestStage: 'Request' },
    ],
  });
  for (const width of [1440, 390]) {
    await send('Emulation.setDeviceMetricsOverride', {
      width,
      height: 1000,
      deviceScaleFactor: 1,
      mobile: width < 768,
    });
    await send('Page.navigate', { url: origin + '/?translationTest=1' });
    await until("!!document.querySelector('.language-trigger')");
    await evaluate(
      "(innerWidth <= 900 && document.querySelector('.header-tools-trigger')?.getAttribute('aria-expanded') === 'false' && document.querySelector('.header-tools-trigger').click(), document.querySelector('.language-trigger').click())",
    );
    await until("!!document.querySelector('.language-panel')");
    assert.equal(
      await evaluate("!!document.querySelector('.language-trigger .language-symbol')"),
      true,
    );
    assert.deepEqual(
      await evaluate(
        "Array.from(document.querySelectorAll('.language-badge'), e => e.textContent)",
      ),
      ['简', 'EN', '繁', 'あ', '한'],
    );
    for (const dark of [false, true]) {
      const desired = dark ? 'dark' : 'light';
      if (await evaluate(`document.documentElement.dataset.serenityTheme !== '${desired}'`)) {
        await evaluate(`document.querySelector('button[aria-label="切换主题"]').click()`);
      }
      await until(`document.documentElement.dataset.serenityTheme === '${desired}'`);
      await evaluate(
        "(()=>{if(!document.querySelector('.language-panel'))(innerWidth <= 900 && document.querySelector('.header-tools-trigger')?.getAttribute('aria-expanded') === 'false' && document.querySelector('.header-tools-trigger').click(), document.querySelector('.language-trigger').click());})()",
      );
      await until("!!document.querySelector('.language-panel')");
      await pause(500);
      const badges = await evaluate(
        "Array.from(document.querySelectorAll('.language-badge'), e => ({width:e.getBoundingClientRect().width,height:e.getBoundingClientRect().height,hidden:e.getAttribute('aria-hidden')}))",
      );
      assert.ok(
        badges.every(
          (badge) =>
            Math.abs(badge.width - 24) < 1 &&
            Math.abs(badge.height - 24) < 1 &&
            badge.hidden === 'true',
        ),
      );
      await pause(250);
      const shot = await send('Page.captureScreenshot', { format: 'png' });
      fs.writeFileSync(
        path.join(root, '.cache', `language-icons-${width}-${desired}.png`),
        Buffer.from(shot.data, 'base64'),
      );
    }
    const bounds = await evaluate(
      "(()=>{const r=document.querySelector('.language-panel').getBoundingClientRect();return {left:r.left,right:r.right,width:innerWidth};})()",
    );
    assert.ok(
      bounds.left >= 0 && bounds.right <= bounds.width,
      'Language dropdown fits the viewport',
    );
    await until(
      "document.querySelector('.header').getAnimations().every(animation => animation.playState === 'finished')",
    );
    const screenshot = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(
      path.join(root, '.cache', `language-switcher-${width}.png`),
      Buffer.from(screenshot.data, 'base64'),
    );
    await send('Input.dispatchKeyEvent', { type: 'keyDown', key: 'Escape', code: 'Escape' });
    await until("!document.querySelector('.language-panel')");
    assert.equal(
      await evaluate("document.activeElement.classList.contains('language-trigger')"),
      true,
    );
  }
  assert.equal(translationRequests.length, 0, 'Opening the menu does not translate');
  await evaluate(
    `(()=>{const area=document.createElement('div');area.innerHTML='<p id="translation-fixture">你好，世界</p><pre>DO_NOT_SEND_CODE</pre><form><input value="DO_NOT_SEND_PRIVATE_DRAFT"></form>';document.querySelector('.theme .scroll').append(area);(innerWidth <= 900 && document.querySelector('.header-tools-trigger')?.getAttribute('aria-expanded') === 'false' && document.querySelector('.header-tools-trigger').click(), document.querySelector('.language-trigger').click());})()`,
  );
  await evaluate("document.querySelector('.language-options button[lang=en]').click()");
  await until(
    "document.getElementById('translation-fixture')?.textContent === 'English translation'",
  );
  await until("!document.querySelector('.language-spinner')");
  assert.ok(
    translationRequests.length > 0,
    'Translation makes a real provider request through the bundled library',
  );
  assert.ok(
    !translationRequests.some((request) => /DO_NOT_SEND/.test(request.postData)),
    'Forms, drafts and code are excluded',
  );
  assert.equal(
    await evaluate("document.querySelector('input[value=DO_NOT_SEND_PRIVATE_DRAFT]').value"),
    'DO_NOT_SEND_PRIVATE_DRAFT',
  );
  await evaluate(
    "(()=>{const p=document.createElement('p');p.id='dynamic-translation';p.textContent='后来加载的新文字';document.querySelector('.theme .scroll').append(p);})()",
  );
  await until(
    "document.getElementById('dynamic-translation')?.textContent === 'English translation'",
  );
  await evaluate("document.body.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true }))");
  await navigate('/archives/post-1?translationTest=1');
  await until("!!document.querySelector('.article-detail-modal')");
  await evaluate(
    "(innerWidth <= 900 && document.querySelector('.header-tools-trigger')?.getAttribute('aria-expanded') === 'false' && document.querySelector('.header-tools-trigger').click(), document.querySelector('.language-trigger').click())",
  );
  await until("!!document.querySelector('.language-panel')");
  await evaluate(
    "window.__sourceResetMarker = document.querySelector('.article-detail-modal');document.querySelector('.language-options button').click()",
  );
  await until(
    "document.documentElement.lang === 'zh-CN' && localStorage.getItem('nuonuo.translation.language') === 'original'",
  );
  await pause(200);
  assert.equal(
    await evaluate(
      "document.querySelector('.article-detail-modal') === window.__sourceResetMarker",
    ),
    true,
    'Restoring original keeps the mounted article dialog',
  );
  assert.equal(
    await evaluate("document.getElementById('translation-fixture')?.textContent"),
    '你好，世界',
  );
  assert.equal(
    await evaluate("document.getElementById('dynamic-translation')?.textContent"),
    '后来加载的新文字',
  );

  await until("!!document.querySelector('.language-trigger')");
  for (const width of [1440, 390]) {
    await send('Emulation.setDeviceMetricsOverride', {
      width,
      height: 1000,
      deviceScaleFactor: 1,
      mobile: width < 768,
    });
    await send('Page.navigate', { url: origin + '/?translationTest=1' });
    await until("!!document.querySelector('.language-trigger')");
    await evaluate(
      "if (!document.querySelector('.language-panel')) (innerWidth <= 900 && document.querySelector('.header-tools-trigger')?.getAttribute('aria-expanded') === 'false' && document.querySelector('.header-tools-trigger').click(), document.querySelector('.language-trigger').click())",
    );
    await until("!!document.querySelector('.language-options button[lang=en]')");
    await evaluate("document.querySelector('.language-options button[lang=en]').click()");
    await until(
      "!document.querySelector('.language-spinner') && localStorage.getItem('nuonuo.translation.language') === 'english'",
    );
    await pause(500);
    const top = await evaluate(
      "(()=>{const e=document.querySelector('.theme main.scroll');e.scrollTop=600;window.__positionReloadMarker=true;return e.scrollTop;})()",
    );
    assert.ok(top > 100, 'Test page has reading scroll room');
    await evaluate(
      "if (!document.querySelector('.language-panel')) (innerWidth <= 900 && document.querySelector('.header-tools-trigger')?.getAttribute('aria-expanded') === 'false' && document.querySelector('.header-tools-trigger').click(), document.querySelector('.language-trigger').click())",
    );
    await until("!!document.querySelector('.language-options button[lang=zh-CN]')");
    await evaluate("document.querySelector('.language-options button[lang=zh-CN]').click()");
    await until(
      "localStorage.getItem('nuonuo.translation.language') === 'original' && document.documentElement.lang === 'zh-CN'",
    );
    await pause(200);
    assert.equal(
      await evaluate('window.__positionReloadMarker'),
      true,
      'Restoring source text does not reload',
    );
    await until(`Math.abs(document.querySelector('.theme main.scroll').scrollTop - ${top}) < 2`);
    assert.equal(await evaluate("localStorage.getItem('nuonuo.translation.language')"), 'original');
    await evaluate(
      "window.__originalClickMarker=true;if (!document.querySelector('.language-panel')) (innerWidth <= 900 && document.querySelector('.header-tools-trigger')?.getAttribute('aria-expanded') === 'false' && document.querySelector('.header-tools-trigger').click(), document.querySelector('.language-trigger').click())",
    );
    await until("!!document.querySelector('.language-options button[lang=zh-CN]')");
    await evaluate("document.querySelector('.language-options button[lang=zh-CN]').click()");
    await pause(200);
    assert.equal(
      await evaluate('window.__originalClickMarker'),
      true,
      'Selecting original twice does not reload',
    );
    assert.ok(
      await evaluate(
        `Math.abs(document.querySelector('.theme main.scroll').scrollTop - ${top}) < 2`,
      ),
    );
    await evaluate(
      "document.body.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true }))",
    );
  }
  translationMode = 'failure';
  await evaluate(
    "(innerWidth <= 900 && document.querySelector('.header-tools-trigger')?.getAttribute('aria-expanded') === 'false' && document.querySelector('.header-tools-trigger').click(), document.querySelector('.language-trigger').click())",
  );
  await until("!!document.querySelector('.language-options button[lang=ja]')");
  await evaluate("document.querySelector('.language-options button[lang=ja]').click()");
  await until("localStorage.getItem('nuonuo.translation.language') === 'original'");
  await until("!document.querySelector('.language-panel')");
  await until("!!document.querySelector('.language-trigger')");
  await evaluate(
    "(innerWidth <= 900 && document.querySelector('.header-tools-trigger')?.getAttribute('aria-expanded') === 'false' && document.querySelector('.header-tools-trigger').click(), document.querySelector('.language-trigger').click())",
  );
  await until("!!document.querySelector('.language-retry')");
  assert.equal(
    await evaluate(
      "document.querySelector('.language-options button[lang=zh-CN]').getAttribute('aria-pressed')",
    ),
    'true',
  );
  assert.equal(await evaluate('document.documentElement.lang'), 'zh-CN');
  assert.equal(
    await evaluate("document.querySelector('.theme').textContent.includes('English translation')"),
    false,
  );
  translationMode = 'success';
  await evaluate(
    "localStorage.removeItem('nuonuo.translation.language');sessionStorage.removeItem('nuonuo.translation.fallback')",
  );
  await send('Page.navigate', { url: origin + '/?translationDefault=1' });
  await until("document.documentElement.lang === 'ko'");
  assert.equal(await evaluate("localStorage.getItem('nuonuo.translation.language')"), 'korean');
  await evaluate("localStorage.setItem('nuonuo.translation.language', 'english')");
  const previousRequests = translationRequests.length;
  await send('Page.navigate', { url: origin + '/' });
  await until("!!document.querySelector('.theme') && document.readyState === 'complete'");
  assert.equal(await evaluate("!!document.querySelector('.language-trigger')"), false);
  assert.equal(translationRequests.length, previousRequests);
  await send('Fetch.disable');
  await evaluate("localStorage.setItem('nuonuo.translation.language', 'original')");
  assert.deepEqual(errors, []);
  console.log(
    'PASS: desktop/mobile language menu, lazy translation, excluded input/code, dynamic content, React navigation, source reset without reload, reading position and failure handling.',
  );
}
async function runHalo228() {
  await send('Runtime.enable');
  await send('Page.enable');
  await send('Network.enable');
  await send('Emulation.setDeviceMetricsOverride', {
    width: 1440,
    height: 1000,
    deviceScaleFactor: 1,
    mobile: false,
  });
  await send('Page.navigate', { url: origin + '/?halo228=1&language=en' });
  await until("!!document.querySelector('.profile-avatar')");
  for (const dark of [false, true, false]) {
    const desired = dark ? 'dark' : 'light';
    if (await evaluate(`document.documentElement.dataset.serenityTheme !== '${desired}'`)) {
      await evaluate(`document.querySelector('button[aria-label="切换主题"]').click()`);
    }
    await until(`document.documentElement.dataset.serenityTheme === '${desired}'`);
    await until(
      `document.querySelector('.profile-avatar')?.getAttribute('src') === '/upload/${desired}-logo.webp'`,
    );
    assert.equal(
      await evaluate("document.querySelector('.brand-home img')?.getAttribute('src')"),
      `/upload/${desired}-logo.webp`,
    );
  }
  await navigate('/archives/post-1?halo228=1');
  await until("!!document.querySelector('.article-detail-modal')");
  assert.equal(await evaluate("new URL(location.href).searchParams.has('language')"), false);
  const navRequest = resourceUrls.find((url) => url.includes('/posts/post-1/navigation'));
  assert.ok(navRequest, 'Navigation should fetch neighboring posts');
  assert.equal(new URL(navRequest).searchParams.get('language'), 'en');
  await evaluate(`document.querySelector('button[aria-label="关闭文章"]').click()`);
  await until("!document.querySelector('.article-detail-modal')");
  const queries = resourceUrls.filter(
    (url) => new URL(url).pathname === '/apis/api.content.halo.run/v1alpha1/posts',
  );
  assert.ok(queries.length, 'Home feed should request its current page');
  for (const request of queries) {
    const url = new URL(request);
    assert.equal(url.searchParams.get('language'), 'en');
    assert.ok(url.searchParams.getAll('sort').includes('spec.pinnedPriority,desc'));
    assert.ok(!url.searchParams.getAll('sort').includes('spec.priority,desc'));
  }
  await evaluate('window.__halo228LanguageMarker = true');
  await navigate('/about?halo228=1&language=ja');
  await until("window.__SERENITY_HALO__?.site?.language === 'ja'");
  assert.equal(await evaluate('window.__halo228LanguageMarker === undefined'), true);
  assert.equal(await evaluate('location.pathname'), '/about');
  assert.deepEqual(errors, []);
  console.log(
    'PASS: Halo 2.28 logo switching, content-language navigation and current pin ordering.',
  );
}
async function runWallpaperControls() {
  await send('Runtime.enable');
  await send('Page.enable');
  for (const width of [390, 1440]) {
    await send('Emulation.setDeviceMetricsOverride', {
      width,
      height: 1000,
      deviceScaleFactor: 1,
      mobile: width < 768,
    });
    await send('Page.navigate', { url: origin + '/?wallpaperControls=1' });
    await until("!!document.querySelector('.frame-wallpaper-inner .wallpaper-media')");
    for (const dark of [false, true]) {
      await evaluate(
        `document.querySelector('.theme').classList.toggle('page-background-dark', ${dark});document.querySelector('.theme').classList.toggle('page-background-light', ${!dark});`,
      );
      const value = await evaluate(`(() => {
        const inner = document.querySelector('.frame-wallpaper-inner');
        const outer = document.querySelector('.theme > .frame-wallpaper');
        return {opacity:getComputedStyle(inner).opacity,blur:getComputedStyle(inner).filter,shade:getComputedStyle(inner,'::after').opacity,outerOpacity:Number(getComputedStyle(outer).opacity),outerBlur:getComputedStyle(outer).filter};
      })()`);
      assert.equal(value.opacity, '0.6');
      assert.equal(value.blur, 'blur(4px)');
      assert.equal(value.shade, '0.4');
      assert.ok(Math.abs(value.outerOpacity - (dark ? (0.5 / 0.88) * 0.78 : 0.5)) < 0.001);
      assert.ok(value.outerBlur.includes(dark ? 'blur(10px)' : 'blur(9px)'));
    }
  }
  assert.deepEqual(errors, []);
  console.log('PASS: saved wallpaper controls apply on desktop/mobile in light/dark modes.');
}
async function runReleaseEntry() {
  await send('Runtime.enable');
  await send('Page.enable');
  await send('Network.enable');
  for (const width of [390, 1440]) {
    await send('Emulation.setDeviceMetricsOverride', {
      width,
      height: 1000,
      deviceScaleFactor: 1,
      mobile: width < 768,
    });
    for (const stale of [false, true]) {
      for (const pathname of ['/', '/archives/post-1']) {
        await send('Page.navigate', {
          url: origin + pathname + (stale ? '?staleEntry=1' : ''),
        });
        await until(
          pathname === '/'
            ? "!!document.querySelector('.home-page .home-auto-feed')"
            : "document.querySelector('.article-detail-modal')?.textContent.includes('Only the current article body')",
        );
        assert.equal(
          await evaluate(`(() => {
          const panel = document.querySelector(${JSON.stringify(pathname === '/' ? '.home-page' : '.article-detail-modal')});
          return panel.getBoundingClientRect().width > 100 && document.styleSheets.length > 0;
        })()`),
          true,
        );
      }
    }
  }
  assert.deepEqual(errors, []);
  console.log(
    'PASS: desktop and mobile home/article pages render with current and cached-template asset URLs.',
  );
}
async function runMobileArticle() {
  await send('Runtime.enable');
  await send('Page.enable');
  for (const width of [390, 480, 600, 620, 767, 1024, 1440, 1920, 2560]) {
    await send('Emulation.setDeviceMetricsOverride', {
      width,
      height: 844,
      deviceScaleFactor: 1,
      mobile: width < 768,
    });
    await send('Page.navigate', { url: origin + '/archives/post-1?tableTest=1' });
    await send('Emulation.setTouchEmulationEnabled', { enabled: width < 768 });
    await until("!!document.querySelector('.article-table-scroll table')");
    await evaluate(
      "document.querySelector('.article-table-scroll').scrollIntoView({block:'start'})",
    );
    await pause(350);
    if (width >= 768) {
      const point = await evaluate(`(() => {
        const wrapper = document.querySelector('.article-table-scroll');
        wrapper.scrollLeft = 0;
        const rect = wrapper.getBoundingClientRect();
        return {x: Math.round(rect.left + 35), y: Math.round(rect.bottom - 12)};
      })()`);
      await send('Input.dispatchMouseEvent', { type: 'mouseMoved', ...point });
      await send('Input.dispatchMouseEvent', {
        type: 'mousePressed',
        ...point,
        button: 'left',
        clickCount: 1,
      });
      await send('Input.dispatchMouseEvent', {
        type: 'mouseMoved',
        x: point.x + 150,
        y: point.y,
        button: 'left',
        buttons: 1,
      });
      await send('Input.dispatchMouseEvent', {
        type: 'mouseReleased',
        x: point.x + 150,
        y: point.y,
        button: 'left',
        clickCount: 1,
      });
      await until("document.querySelector('.article-table-scroll').scrollLeft > 0");
    }
    if (width < 768) {
      await evaluate(
        "document.querySelector('.article-table-scroll').scrollIntoView({block:'start'})",
      );
      await pause(350);
      const point = await evaluate(`(() => {
        const wrapper = document.querySelector('.article-table-scroll');
        wrapper.scrollLeft = 0;
        const rect = wrapper.getBoundingClientRect();
        return {x: Math.round(rect.right - 30), y: Math.round(Math.max(rect.top, 100) + 60)};
      })()`);
      await send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [point] });
      for (let step = 1; step <= 12; step++) {
        await send('Input.dispatchTouchEvent', {
          type: 'touchMove',
          touchPoints: [{ x: point.x - step * 18, y: point.y }],
        });
        await pause(20);
      }
      await send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
      await until("document.querySelector('.article-table-scroll').scrollLeft > 0");
    }
    const result = await evaluate(`(() => {
      const wrapper = document.querySelector('.article-table-scroll');
      const content = wrapper.closest('.article-rendered-content');
      wrapper.scrollLeft = wrapper.scrollWidth;
      const lastCell = wrapper.querySelector('tbody td:last-child');
      return {
        scrollable: wrapper.scrollWidth > wrapper.clientWidth,
        scrollbarVisible: getComputedStyle(wrapper).scrollbarWidth !== 'none' && getComputedStyle(wrapper, '::-webkit-scrollbar').display !== 'none',
        insideArticle: wrapper.getBoundingClientRect().right <= wrapper.closest('.article-body').getBoundingClientRect().right + 1,
        moved: wrapper.scrollLeft > 0,
        contained: wrapper.getBoundingClientRect().right <= content.getBoundingClientRect().right + 1,
        lastColumnVisible: lastCell.getBoundingClientRect().right <= wrapper.getBoundingClientRect().right + 1,
        quickScrollHidden: getComputedStyle(document.querySelector('.quick-scroll-controls')).display === 'none',
        plainHeaders: [...wrapper.querySelectorAll('th strong')].every(el => !el.classList.contains('article-inline-emphasis') && getComputedStyle(el).borderTopWidth === '0px'),
        singleLineHeaders: [...wrapper.querySelectorAll('th')].every(el => getComputedStyle(el).whiteSpace === 'nowrap'),
        singleLineLabels: [...wrapper.querySelectorAll('th strong, td strong')].every(el => {
          const range = document.createRange();
          range.selectNodeContents(el);
          const rects = [...range.getClientRects()];
          return rects.every(rect => Math.abs(rect.top - rects[0].top) < 1);
        }),
        preservesEditorWidth: wrapper.querySelector('table').offsetWidth >= 988,
        copyrightRowsWide: [...document.querySelectorAll('.article-copyright-row')].every(row => {
          const text = row.querySelector(':scope > a, :scope > p');
          return text.getBoundingClientRect().width > row.clientWidth * 0.7;
        }),
        copyrightRowCount: document.querySelectorAll('.article-copyright-row').length,
      };
    })()`);
    assert.equal(result.scrollable, true, JSON.stringify({ width, result }));
    assert.equal(result.scrollbarVisible, true);
    assert.equal(result.insideArticle, true);
    assert.equal(result.moved, true);
    assert.equal(result.contained, true);
    assert.equal(result.lastColumnVisible, true);
    assert.equal(result.quickScrollHidden, width < 768);
    assert.equal(result.plainHeaders, true);
    assert.equal(result.singleLineHeaders, true);
    assert.equal(result.singleLineLabels, true);
    assert.equal(result.preservesEditorWidth, true);
    assert.equal(result.copyrightRowCount, 2);
    assert.equal(result.copyrightRowsWide, true, JSON.stringify({ width, result }));
  }
  assert.deepEqual(errors, []);
  console.log(
    'PASS: article tables scroll to the last column at mobile and desktop widths; mobile global scroll controls are hidden.',
  );
}
async function runOverlay() {
  await send('Runtime.enable');
  await send('Page.enable');
  await send('Emulation.setDeviceMetricsOverride', {
    width: 1440,
    height: 1000,
    deviceScaleFactor: 1,
    mobile: false,
  });
  await send('Page.navigate', {
    url: origin + '/',
  });
  await until("!!document.querySelector('.home-auto-feed .page-number')");
  await pause(700);
  await evaluate(
    "[...document.querySelectorAll('button')].find(button=>button.textContent.trim()==='三列').click()",
  );
  await until("!!document.querySelector('.standard-post-timeline.layout-triple')");
  await evaluate(
    "[...document.querySelectorAll('.home-auto-feed .page-number')].find(button=>button.textContent==='2').click()",
  );
  await until(
    "document.querySelector('.home-auto-feed .page-number.active')?.textContent==='2' && document.querySelector('.home-auto-feed').textContent.includes('Post 12')",
  );
  const prepare = async (kind) => {
    await evaluate(
      `(()=>{const root=document.querySelector('main.scroll');root.scrollTop=Math.min(850,root.scrollHeight-root.clientHeight);window.__origin={href:location.pathname+location.search+location.hash,title:document.title,root,top:root.scrollTop,viewport:document.querySelector('.page-viewport'),body:document.querySelector(${JSON.stringify(kind === 'home' ? '.home-page' : '.archive-space-page')}),bootstrap:window.__SERENITY_HALO__,transform:getComputedStyle(document.querySelector('.page-viewport')).transform,left:root.getBoundingClientRect().left,width:root.getBoundingClientRect().width};})()`,
    );
    assert.ok(await evaluate('window.__origin.top>0'));
  };
  const unchanged = async (kind) => {
    const result = await evaluate(
      `(()=>{const o=window.__origin,root=document.querySelector('main.scroll');return {sameRoot:root===o.root,sameViewport:document.querySelector('.page-viewport')===o.viewport,sameBody:document.querySelector(${JSON.stringify(kind === 'home' ? '.home-page' : '.archive-space-page')})===o.body,sameBootstrap:window.__SERENITY_HALO__===o.bootstrap,scrollDelta:Math.abs(root.scrollTop-o.top),leftDelta:Math.abs(root.getBoundingClientRect().left-o.left),widthDelta:Math.abs(root.getBoundingClientRect().width-o.width),sameTransform:getComputedStyle(o.viewport).transform===o.transform};})()`,
    );
    assert.equal(result.sameRoot, true);
    assert.equal(result.sameViewport, true);
    assert.equal(result.sameBody, true);
    assert.equal(result.sameBootstrap, true);
    assert.ok(result.scrollDelta < 1, JSON.stringify(result));
    assert.ok(result.leftDelta < 1, JSON.stringify(result));
    assert.ok(result.widthDelta < 1, JSON.stringify(result));
    assert.equal(result.sameTransform, true);
  };
  const openCard = async (kind) => {
    await evaluate(
      kind === 'home'
        ? "document.querySelector('.standard-post-timeline .space-reference-article-card > div.cursor-pointer').click()"
        : "document.querySelector('.archive-space-timeline').firstElementChild.click()",
    );
    await until(
      "document.querySelector('.article-detail-modal')?.textContent.includes('Only the current article body')",
    );
    await pause(100);
    await unchanged(kind);
  };
  const closeAndCheck = async (kind, method) => {
    if (method === 'x') await evaluate("document.querySelector('.article-modal-close').click()");
    if (method === 'escape')
      await evaluate(
        "window.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',bubbles:true}))",
      );
    if (method === 'back') await evaluate('history.back()');
    await until(
      "!document.querySelector('.article-detail-modal') && location.pathname+location.search+location.hash===window.__origin.href",
    );
    await pause(100);
    await unchanged(kind);
    assert.equal(await evaluate('document.title===window.__origin.title'), true);
  };
  await prepare('home');
  let mark = requests.length;
  await openCard('home');
  await until("!!document.querySelector('.article-related a')");
  await evaluate("document.querySelector('.article-related a').click()");
  await until(
    "document.querySelector('.article-detail-modal')?.getAttribute('aria-label')==='Post 0'",
  );
  await unchanged('home');
  await closeAndCheck('home', 'x');
  assert.equal(
    await evaluate("document.querySelector('.home-auto-feed .page-number.active').textContent"),
    '2',
  );
  assert.equal(
    await evaluate("!!document.querySelector('.standard-post-timeline.layout-triple')"),
    true,
  );
  assert.equal(
    requests
      .slice(mark)
      .filter((url) => url === '/' || url.startsWith('/apis/api.content.halo.run/v1alpha1/posts?'))
      .length,
    0,
  );
  for (const method of ['escape', 'back']) {
    await prepare('home');
    mark = requests.length;
    await openCard('home');
    await closeAndCheck('home', method);
    assert.equal(
      requests
        .slice(mark)
        .filter(
          (url) => url === '/' || url.startsWith('/apis/api.content.halo.run/v1alpha1/posts?'),
        ).length,
      0,
    );
  }
  await evaluate('history.forward()');
  await until("!!document.querySelector('.article-detail-modal')");
  await closeAndCheck('home', 'x');
  await navigate('/archives/page/2');
  await until(
    "document.querySelector('.archive-year-pagination [aria-live]')?.textContent==='2 / 4'",
  );
  await pause(400);
  await prepare('archive');
  mark = requests.length;
  await openCard('archive');
  await closeAndCheck('archive', 'x');
  assert.equal(
    await evaluate("document.querySelector('.archive-year-pagination [aria-live]').textContent"),
    '2 / 4',
  );
  assert.equal(
    await evaluate("document.querySelector('.archive-year-badge').textContent.includes('2025')"),
    true,
  );
  assert.equal(requests.slice(mark).filter((url) => url === '/archives/page/2').length, 0);
  await prepare('archive');
  await openCard('archive');
  await closeAndCheck('archive', 'back');
  await send('Page.navigate', {
    url: origin + '/archives/post-9',
  });
  await until("!!document.querySelector('.article-detail-modal')");
  await pause(700);
  await evaluate("document.querySelector('.article-modal-close').click()");
  await until(
    "location.pathname==='/inkstream' && !document.querySelector('.article-detail-modal') && !!document.querySelector('.writing-card-grid')",
  );
  assert.deepEqual(errors, []);
  console.log(
    'PASS: home page 2/triple layout and archive page 2 keep identical mounted DOM, bootstrap, scroll and background position during article/related-post opening; X/Escape/Back/Forward preserve the origin without a list refetch; direct article entry closes to a real list; no JavaScript exceptions.',
  );
}
async function runPagination() {
  await send('Runtime.enable');
  await send('Page.enable');
  await send('Emulation.setDeviceMetricsOverride', {
    width: 1440,
    height: 1000,
    deviceScaleFactor: 1,
    mobile: false,
  });
  await send('Page.navigate', {
    url: origin + '/archives',
  });
  await until(
    "document.querySelector('.archive-year-pagination [aria-live]')?.textContent==='1 / 4'",
  );
  await pause(700);
  assert.equal(
    await evaluate("document.querySelector('.archive-space-timeline').children.length"),
    10,
  );
  assert.equal(
    await evaluate(
      'document.querySelector(\'nav[aria-label="文章分页"] [aria-current="page"]\').textContent',
    ),
    '1',
  );
  await evaluate(
    "[...document.querySelector('.archive-year-pagination').querySelectorAll('a')].find(a=>a.textContent==='下一页').click()",
  );
  await until(
    "location.pathname==='/archives/page/2' && document.querySelector('.archive-year-badge')?.textContent.includes('2025') && document.querySelector('.archive-year-pagination [aria-live]')?.textContent==='2 / 4'",
  );
  assert.equal(
    await evaluate(
      'document.querySelector(\'nav[aria-label="文章分页"] [aria-current="page"]\').textContent',
    ),
    '2',
  );
  assert.equal(
    await evaluate("document.querySelector('.archive-space-timeline').children.length"),
    10,
  );
  await evaluate(
    "[...document.querySelector('nav[aria-label=\"文章分页\"]').querySelectorAll('a.page-number')].find(a=>a.textContent==='4').click()",
  );
  await until(
    "location.pathname==='/archives/page/4' && document.querySelector('.archive-space-page')?.textContent.includes('Post 35') && document.querySelector('.archive-year-pagination [aria-live]')?.textContent==='4 / 4'",
  );
  assert.equal(
    await evaluate("document.querySelector('.archive-space-timeline').children.length"),
    6,
  );
  assert.equal(
    await evaluate(
      "[...document.querySelector('.archive-year-pagination').querySelectorAll('button')].find(a=>a.textContent==='下一页').disabled",
    ),
    true,
  );
  await evaluate(
    "[...document.querySelector('nav[aria-label=\"文章分页\"]').querySelectorAll('a.page-number')].find(a=>a.textContent==='1').click()",
  );
  await until(
    "location.pathname==='/archives' && document.querySelector('.archive-year-badge')?.textContent.includes('2026') && document.querySelector('.archive-year-pagination [aria-live]')?.textContent==='1 / 4'",
  );
  await navigate('/moments');
  await until(
    "document.querySelector('.moment-feed-paged [aria-live]')?.textContent==='1 / 251' && document.querySelector('.moments-space-page')?.textContent.includes('Moment 0')",
  );
  await evaluate(
    "[...document.querySelector('.moment-feed-paged .archive-year-pagination').querySelectorAll('a')].find(a=>a.textContent==='下一页').click()",
  );
  await until(
    "document.querySelector('.moment-feed-paged [aria-live]')?.textContent==='2 / 251' && document.querySelector('.moments-space-page')?.textContent.includes('Moment 4')",
  );
  assert.equal(
    await evaluate(
      "document.querySelector('.moments-space-page').parentElement.querySelector('nav.pagination [aria-current=\"page\"]').textContent",
    ),
    '2',
  );
  await navigate('/photos');
  await until(
    "document.querySelector('.gallery-photo-card figcaption small')?.textContent==='风景' && !!document.querySelector('.gallery-pagination')",
  );
  assert.deepEqual(
    await evaluate(
      "[...document.querySelectorAll('.gallery-pagination strong')].map(node=>node.textContent)",
    ),
    ['1 / 84', '1 / 84'],
  );
  await evaluate(
    "[...document.querySelector('.gallery-pagination').querySelectorAll('a')].find(a=>a.textContent==='下一页').click()",
  );
  await until(
    "location.search==='?page=2' && document.querySelector('.gallery-space-page')?.textContent.includes('Photo 12')",
  );
  assert.deepEqual(
    await evaluate(
      "[...document.querySelectorAll('.gallery-pagination strong')].map(node=>node.textContent)",
    ),
    ['2 / 84', '2 / 84'],
  );
  await send('Emulation.setDeviceMetricsOverride', {
    width: 390,
    height: 844,
    deviceScaleFactor: 1,
    mobile: true,
  });
  await navigate('/archives/page/2');
  await until(
    "document.querySelector('.archive-year-pagination [aria-live]')?.textContent==='2 / 4' && document.querySelector('.archive-year-badge')?.textContent.includes('2025')",
  );
  assert.equal(
    await evaluate(
      'document.querySelector(\'nav[aria-label="文章分页"] [aria-current="page"]\').textContent',
    ),
    '2',
  );
  await evaluate(
    "[...document.querySelector('.archive-year-pagination').querySelectorAll('a')].find(a=>a.textContent==='下一页').click()",
  );
  await until(
    "location.pathname==='/archives/page/3' && document.querySelector('.archive-year-pagination [aria-live]')?.textContent==='3 / 4'",
  );
  assert.equal(
    await evaluate(
      'document.querySelector(\'nav[aria-label="文章分页"] [aria-current="page"]\').textContent',
    ),
    '3',
  );
  assert.deepEqual(errors, []);
  console.log(
    'PASS: browser clicks on top and bottom controls; archive 1/4 -> 2/4 -> 4/4 -> 1/4; 2026 -> 2025 -> 2026; all ten records and final six visible; moments/gallery pager synchronization; mobile archive paging; no JavaScript exceptions.',
  );
}
async function runPrivacy() {
  await send('Runtime.enable');
  await send('Network.enable');
  await send('Page.enable');
  await send('Emulation.setDeviceMetricsOverride', {
    width: 1440,
    height: 1000,
    deviceScaleFactor: 1,
    mobile: false,
  });
  await send('Page.navigate', {
    url: origin + '/about',
  });
  await until("!!document.querySelector('.about-milestone-banner img')");
  await evaluate(
    "document.querySelector('.about-milestone-banner img').scrollIntoView({block:'center'})",
  );
  await until(
    "document.querySelector('.about-milestone-banner img').complete && document.querySelector('.about-milestone-banner img').naturalWidth>0",
  );
  assert.equal(
    await evaluate("new URL(document.querySelector('.about-milestone-banner img').src).pathname"),
    '/themes/theme-nuonuo/assets/default-wallpaper.webp',
  );
  assert.equal(
    resourceUrls.some((url) => url.includes('images.unsplash.com')),
    false,
  );
  assert.deepEqual(
    resourceUrls.filter((url) => /^https?:/.test(url) && new URL(url).origin !== origin),
    [],
  );
  await send('Page.navigate', {
    url: origin + '/about?banner=custom',
  });
  await until("!!document.querySelector('.about-milestone-banner img')");
  await evaluate(
    "document.querySelector('.about-milestone-banner img').scrollIntoView({block:'center'})",
  );
  await until(
    "document.querySelector('.about-milestone-banner img').complete && document.querySelector('.about-milestone-banner img').naturalWidth>0",
  );
  assert.equal(
    await evaluate("new URL(document.querySelector('.about-milestone-banner img').src).pathname"),
    '/sample.svg',
  );
  assert.equal(
    resourceUrls.some((url) => url.includes('images.unsplash.com')),
    false,
  );
  assert.deepEqual(errors, []);
  console.log(
    'PASS: browser about timeline with unset image loads the built-in WebP, custom image still takes precedence, no Unsplash or other third-party request in the local-default fixture, no JavaScript exceptions.',
  );
}

async function runAppearance() {
  await send('Runtime.enable');
  await send('Page.enable');
  await send('Network.enable');
  for (const [width, expected] of [
    [390, 'default-wallpaper-960.webp'],
    [1100, 'default-wallpaper-1280.webp'],
    [1440, 'default-wallpaper.webp'],
  ]) {
    await send('Emulation.setDeviceMetricsOverride', {
      width,
      height: 900,
      deviceScaleFactor: 1,
      mobile: false,
    });
    await send('Page.navigate', { url: origin + '/' });
    await until("!!document.querySelector('.wallpaper-media')?.naturalWidth");
    assert.equal(
      await evaluate(
        "new URL(document.querySelector('.wallpaper-media').currentSrc).pathname.split('/').pop()",
      ),
      expected,
    );
  }
  // Compare the computed styles of the same button classes used by the three dialogs.
  await evaluate(`(()=>{
    const fixture=document.createElement('div');fixture.id='close-fixture';
    fixture.style.cssText='position:fixed;inset:20px;z-index:2147483647;background:white';
    fixture.innerHTML='<button class="friend-visit-close" style="top:30px;left:30px">x</button><div class="article-modal-actions"><button class="article-modal-close" style="position:absolute;top:30px;left:130px">x</button></div><button class="project-dialog-close absolute right-4 top-4 cursor-pointer rounded-xl border-2 border-slate-800 bg-slate-100 p-1.5 dark:bg-slate-800" style="top:30px;left:230px;width:30px">x</button>';
    document.body.append(fixture);
  })()`);
  for (const dark of [false, true]) {
    await evaluate(
      `document.documentElement.classList.toggle('dark',${dark});document.documentElement.dataset.serenityTheme='${dark ? 'dark' : 'light'}'`,
    );
    const states = [];
    for (const selector of [
      '.friend-visit-close',
      '.article-modal-close',
      '.project-dialog-close',
    ]) {
      await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: 800, y: 800 });
      await pause(250);
      const rect = await evaluate(
        `(()=>{const r=document.querySelector('#close-fixture ${selector}').getBoundingClientRect();return {x:r.x+r.width/2,y:r.y+r.height/2}})()`,
      );
      await send('Input.dispatchMouseEvent', { type: 'mouseMoved', ...rect });
      await pause(300);
      states.push(
        await evaluate(
          `(()=>{const s=getComputedStyle(document.querySelector('#close-fixture ${selector}'));return {transform:s.transform,background:s.backgroundColor,color:s.color,transition:s.transitionDuration}})()`,
        ),
      );
    }
    assert.deepEqual(states[1], states[0]);
    assert.deepEqual(states[2], states[0]);
    assert.notEqual(states[0].transform, 'none');
  }
  await send('Emulation.setEmulatedMedia', {
    features: [{ name: 'prefers-reduced-motion', value: 'reduce' }],
  });
  assert.equal(
    await evaluate(
      "getComputedStyle(document.querySelector('#close-fixture .article-modal-close')).transform",
    ),
    'none',
  );
  await send('Emulation.setEmulatedMedia', { features: [] });
  assert.deepEqual(errors, []);
  console.log(
    'PASS: responsive wallpaper currentSrc at mobile/tablet/desktop sizes; matching close hover in light/dark mode and reduced motion.',
  );
}

async function runBangumiClose() {
  await send('Runtime.enable');
  await send('Page.enable');
  await send('Emulation.setDeviceMetricsOverride', {
    width: 1440,
    height: 1000,
    deviceScaleFactor: 1,
    mobile: false,
  });
  await send('Page.navigate', { url: origin + '/watchlist' });
  await until("!!document.querySelector('.mochi-series-copy footer button')");
  await evaluate("document.querySelector('.mochi-series-copy footer button').click()");
  await until("!!document.querySelector('.project-detail-overlay .project-dialog-close')");
  const rect = await evaluate(
    "(() => {const r = document.querySelector('.project-dialog-close').getBoundingClientRect(); return {x:r.x+r.width/2,y:r.y+r.height/2};})()",
  );
  await send('Input.dispatchMouseEvent', { type: 'mouseMoved', ...rect });
  await pause(250);
  assert.equal(
    await evaluate(
      "getComputedStyle(document.querySelector('.project-dialog-close')).backgroundColor",
    ),
    'rgb(255, 40, 98)',
  );
  assert.notEqual(
    await evaluate("getComputedStyle(document.querySelector('.project-dialog-close')).transform"),
    'none',
  );
  await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: 5, y: 5 });
  await pause(250);
  assert.equal(
    await evaluate("getComputedStyle(document.querySelector('.project-dialog-close')).transform"),
    'none',
  );
  await evaluate("document.querySelector('.project-dialog-close').click()");
  await until("!document.querySelector('.project-detail-overlay')");
  assert.deepEqual(errors, []);
  console.log(
    'PASS: anime details reuse the project close hover animation, reset on leave, and dismiss on click.',
  );
}
async function runProjectClose() {
  await send('Runtime.enable');
  await send('Page.enable');
  await send('Emulation.setDeviceMetricsOverride', {
    width: 1440,
    height: 1000,
    deviceScaleFactor: 1,
    mobile: false,
  });
  await send('Page.navigate', { url: origin + '/projects' });
  await until("!!document.querySelector('.project-card-open')");
  // Programmatic opening exercises focus-visible, unlike the old isolated button fixture.
  await evaluate("document.querySelector('.project-card-open').click()");
  await until("!!document.querySelector('.project-dialog-close')");
  await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: 5, y: 5 });
  await pause(300);
  const state = () =>
    evaluate(
      "(()=>{const b=document.querySelector('.project-dialog-close'),s=getComputedStyle(b);return {focused:document.activeElement===b,transform:s.transform,background:s.backgroundColor}})()",
    );
  const initial = await state();
  assert.equal(initial.focused, false);
  assert.equal(initial.transform, 'none');
  const styles = await evaluate(`(()=>{
    const project=document.querySelector('.project-dialog-close');
    const reference=document.createElement('button');reference.className='friend-visit-close';reference.textContent='\u00d7';project.parentNode.append(reference);
    const read=b=>{const s=getComputedStyle(b);return Object.fromEntries(['width','height','borderWidth','borderRadius','backgroundColor','fontSize','lineHeight','padding','outlineStyle'].map(k=>[k,s[k]]));};
    const result={project:read(project),reference:read(reference),text:project.textContent};reference.remove();return result;
  })()`);
  assert.deepEqual(styles.project, styles.reference);
  assert.equal(styles.text.trim(), '\u00d7');
  assert.notEqual(initial.background, 'rgb(255, 40, 98)');
  const rect = await evaluate(
    "(()=>{const r=document.querySelector('.project-dialog-close').getBoundingClientRect();return {x:r.x+r.width/2,y:r.y+r.height/2}})()",
  );
  await send('Input.dispatchMouseEvent', { type: 'mouseMoved', ...rect });
  await pause(300);
  const hover = await state();
  assert.notEqual(hover.transform, 'none');
  assert.equal(hover.background, 'rgb(255, 40, 98)');
  await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: 5, y: 5 });
  await pause(300);
  assert.equal((await state()).transform, 'none');
  assert.equal((await state()).background, initial.background);
  await send('Input.dispatchMouseEvent', { type: 'mouseMoved', ...rect });
  await send('Input.dispatchMouseEvent', {
    type: 'mousePressed',
    ...rect,
    button: 'left',
    clickCount: 1,
  });
  await send('Input.dispatchMouseEvent', {
    type: 'mouseReleased',
    ...rect,
    button: 'left',
    clickCount: 1,
  });
  await until("!document.querySelector('.project-detail-overlay')");
  assert.deepEqual(errors, []);
  console.log(
    'PASS: actual project dialog autofocus stays neutral; pointer entry animates, leave resets and X closes.',
  );
}

async function runGalleryClose() {
  await send('Runtime.enable');
  await send('Page.enable');
  await send('Emulation.setDeviceMetricsOverride', {
    width: 1440,
    height: 1000,
    deviceScaleFactor: 1,
    mobile: false,
  });
  await send('Page.navigate', { url: origin + '/photos' });
  await until("!!document.querySelector('.gallery-page-grid')");
  for (const dark of [false, true]) {
    await evaluate(
      `document.documentElement.classList.toggle('dark',${dark});document.documentElement.dataset.serenityTheme='${dark ? 'dark' : 'light'}'`,
    );
    await evaluate("document.querySelector('.gallery-photo-card').click()");
    await until("!!document.querySelector('.gallery-lightbox-panel button')");
    const style = () =>
      evaluate(
        "(()=>{const b=document.querySelector('.gallery-lightbox-panel button'),s=getComputedStyle(b);return {transform:s.transform,background:s.backgroundColor,color:s.color}})()",
      );
    await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: 5, y: 5 });
    await pause(250);
    const initial = await style();
    assert.equal(initial.transform, 'none');
    const rect = await evaluate(
      "(()=>{const r=document.querySelector('.gallery-lightbox-panel button').getBoundingClientRect();return {x:r.x+r.width/2,y:r.y+r.height/2}})()",
    );
    await send('Input.dispatchMouseEvent', { type: 'mouseMoved', ...rect });
    await pause(300);
    const hovered = await style();
    assert.notEqual(hovered.transform, 'none');
    assert.equal(hovered.background, 'rgb(255, 40, 98)');
    assert.equal(hovered.color, 'rgb(255, 255, 255)');
    await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: 5, y: 5 });
    await pause(300);
    assert.deepEqual(await style(), initial);
    await evaluate("document.querySelector('.gallery-lightbox-panel button').click()");
    await until("!document.querySelector('.gallery-lightbox')");
  }
  assert.deepEqual(errors, []);
  console.log(
    'PASS: actual gallery preview close animates on hover in light/dark mode, resets on leave and closes successfully.',
  );
}

async function runPolaroid() {
  await send('Runtime.enable');
  await send('Page.enable');
  await send('Emulation.setDeviceMetricsOverride', {
    width: 1440,
    height: 1000,
    deviceScaleFactor: 1,
    mobile: false,
  });
  await send('Page.navigate', { url: origin + '/?polaroid=custom' });
  await until("document.querySelector('.hero-polaroid-picture img')?.naturalWidth > 0");
  assert.equal(
    await evaluate("new URL(document.querySelector('.hero-polaroid-picture img').src).pathname"),
    '/sample.svg',
  );
  assert.equal(
    await evaluate("document.querySelector('.hero-polaroid-caption').textContent"),
    'Configured photo',
  );
  await send('Page.navigate', { url: origin + '/?polaroid=empty' });
  await until("!!document.querySelector('.hero-polaroid-picture svg')");
  assert.equal(
    await evaluate("document.querySelector('.hero-polaroid-caption').textContent"),
    'Configured photo',
  );
  assert.equal(await evaluate("document.querySelector('.hero-polaroid-picture img')"), null);
  assert.deepEqual(errors, []);
  console.log(
    'PASS: homepage renders configured Halo polaroid image and caption; empty image retains placeholder.',
  );
}

async function runGalleryGroups() {
  await send('Runtime.enable');
  await send('Page.enable');
  await send('Emulation.setDeviceMetricsOverride', {
    width: 1440,
    height: 1000,
    deviceScaleFactor: 1,
    mobile: false,
  });
  await send('Page.navigate', { url: origin + '/photos?page=2' });
  await until(
    "document.querySelector('.gallery-photo-card figcaption small')?.textContent==='风景'",
  );
  const groups = await evaluate(
    "[...document.querySelectorAll('.links-filter-panel a')].map(a=>a.textContent.replace(/\\s/g,''))",
  );
  assert.deepEqual(groups, ['全部(1002)', '风景(977)', '生活里的小片段(25)', '待记录(0)']);
  assert.equal(
    await evaluate("document.querySelector('.gallery-photo-card figcaption small').textContent"),
    '风景',
  );
  await evaluate("document.querySelector('.links-filter-panel a[href*=album-b]').click()");
  await until(
    "location.search==='?photoGroup=album-b' && document.querySelector('.gallery-pagination [aria-live]')?.textContent==='1 / 3'",
  );
  assert.equal(await evaluate("document.querySelectorAll('.gallery-photo-card').length"), 12);
  assert.equal(
    await evaluate(
      "document.querySelector('.links-filter-panel a[aria-current]').textContent.replace(/\\s/g,'')",
    ),
    '生活里的小片段(25)',
  );
  await evaluate(
    "[...document.querySelector('.gallery-pagination').querySelectorAll('a')].at(-1).click()",
  );
  await until(
    "location.search.includes('page=2') && document.querySelector('.gallery-pagination [aria-live]')?.textContent==='2 / 3'",
  );
  assert.equal(await evaluate("new URL(location.href).searchParams.get('photoGroup')"), 'album-b');
  await evaluate(
    "[...document.querySelector('.gallery-pagination').querySelectorAll('a')].at(-1).click()",
  );
  await until("document.querySelector('.gallery-pagination [aria-live]')?.textContent==='3 / 3'");
  assert.equal(await evaluate("document.querySelectorAll('.gallery-photo-card').length"), 1);
  await evaluate("document.querySelector('.links-filter-panel a[href*=empty]').click()");
  await until(
    "location.search==='?photoGroup=empty' && !document.querySelector('.gallery-photo-card')",
  );
  await evaluate("document.querySelector('.links-filter-panel a').click()");
  await until(
    "location.search==='' && document.querySelector('.gallery-pagination [aria-live]')?.textContent==='1 / 84'",
  );
  assert.deepEqual(errors, []);
  console.log(
    'PASS: full photo group names, backend order/counts, empty groups, group change resets page, group paging retains filter and final single photo; return to all works.',
  );
}

async function runMomentComment() {
  await send('Runtime.enable');
  await send('Page.enable');
  await send('Emulation.setDeviceMetricsOverride', {
    width: 1440,
    height: 1000,
    deviceScaleFactor: 1,
    mobile: false,
  });
  await send('Page.navigate', { url: origin + '/moments' });
  await until("!!document.querySelector('.moment-comment-toggle')");
  await evaluate(
    "document.querySelector('.moment-comment-toggle').scrollIntoView({block:'center'})",
  );
  await pause(400);
  for (const dark of [false, true]) {
    await evaluate(
      `document.documentElement.classList.toggle('dark',${dark});document.documentElement.dataset.serenityTheme='${dark ? 'dark' : 'light'}'`,
    );
    await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: 5, y: 5 });
    await pause(250);
    const state = () =>
      evaluate(
        "(()=>{const b=document.querySelector('.moment-comment-toggle'),s=getComputedStyle(b.querySelector('svg'));return {transform:s.transform,color:s.color,shadow:s.filter,expanded:b.getAttribute('aria-expanded')}})()",
      );
    const initial = await state();
    assert.equal(initial.transform, 'none');
    assert.equal(initial.expanded, 'false');
    assert.equal(initial.shadow, 'none');
    const rect = await evaluate(
      "(()=>{const r=document.querySelector('.moment-comment-toggle').getBoundingClientRect();return {x:r.x+r.width/2,y:r.y+r.height/2}})()",
    );
    await send('Input.dispatchMouseEvent', { type: 'mouseMoved', ...rect });
    await pause(300);
    assert.notEqual((await state()).transform, 'none');
    assert.equal((await state()).color, 'rgb(244, 63, 94)');
    assert.notEqual((await state()).shadow, 'none');
    await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: 5, y: 5 });
    await pause(300);
    assert.deepEqual(await state(), initial);
  }
  await evaluate("document.querySelector('.moment-comment-toggle').click()");
  await until(
    "document.querySelector('.moment-comment-toggle').getAttribute('aria-expanded')==='true'",
  );
  assert.equal(
    await evaluate(
      "(()=>{const b=document.querySelector('.moment-comment-toggle');return document.getElementById(b.getAttribute('aria-controls')).classList.contains('hidden')})()",
    ),
    false,
  );
  await evaluate(
    "document.querySelector('.moment-comment-toggle').click();document.activeElement.blur()",
  );
  await until(
    "document.querySelector('.moment-comment-toggle').getAttribute('aria-expanded')==='false'",
  );
  await send('Emulation.setEmulatedMedia', {
    features: [{ name: 'prefers-reduced-motion', value: 'reduce' }],
  });
  assert.equal(
    await evaluate(
      "getComputedStyle(document.querySelector('.moment-comment-toggle > svg')).transform",
    ),
    'none',
  );
  await send('Emulation.setEmulatedMedia', { features: [] });
  assert.deepEqual(errors, []);
  console.log(
    'PASS: actual moment comment button has theme styling and hover motion in light/dark mode; expand/collapse and reduced motion work.',
  );
}

async function runPageImages() {
  await send('Runtime.enable');
  await send('Page.enable');
  await send('Emulation.setDeviceMetricsOverride', {
    width: 800,
    height: 600,
    deviceScaleFactor: 1,
    mobile: false,
  });
  const start = requests.length;
  await send('Page.navigate', { url: origin + '/photos?photoGroup=album-b&imageTest=1' });
  await until(
    "document.querySelectorAll('.gallery-photo-card .serenity-image-frame')[1]?.dataset.imageState==='ready'",
  );
  assert.equal(
    await evaluate(
      "document.querySelectorAll('.gallery-photo-card .serenity-image-frame')[0].dataset.imageState",
    ),
    'loading',
  );
  await until(
    "[...document.querySelectorAll('.gallery-photo-card .serenity-image-frame')].every(f=>f.dataset.imageState==='ready')",
  );
  const requested = requests
    .slice(start)
    .filter((url) => url.includes('/thumbnails/-/via-uri') && url.includes('image-test-'));
  assert.equal(new Set(requested).size, 12);
  assert.equal(
    requests.slice(start).some((url) => url.includes('gallery-thumbnail-worker')),
    false,
  );
  assert.equal(
    await evaluate(
      "document.querySelectorAll('.gallery-photo-card .serenity-image-frame')[11].getBoundingClientRect().top>innerHeight",
    ),
    true,
  );
  assert.ok(
    await evaluate(
      "[...document.querySelectorAll('.gallery-photo-card img[data-serenity-image]')].every(i=>i.currentSrc.includes('/thumbnails/-/via-uri') && i.naturalWidth<=960)",
    ),
  );
  assert.deepEqual(errors, []);
  console.log(
    'PASS: every current-page image loads before scrolling; fast images display while the first is still loading; official responsive thumbnails downloaded directly, without a worker.',
  );
}

async function runHomeCovers() {
  await send('Runtime.enable');
  await send('Page.enable');
  await send('Emulation.setDeviceMetricsOverride', {
    width: 1440,
    height: 1000,
    deviceScaleFactor: 1,
    mobile: false,
  });
  const start = requests.length;
  await send('Page.navigate', { url: origin + '/' });
  await until(
    `!!document.querySelector('.home-auto-feed img[src="/upload/sample.webp"]')?.naturalWidth`,
  );
  const covers = await evaluate(
    `[...document.querySelectorAll('.home-auto-feed img[src="/upload/sample.webp"]')].map(i=>({src:i.getAttribute('src'),loading:i.loading,placeholder:!!i.closest('.serenity-image-frame')}))`,
  );
  assert.ok(covers.length > 0);
  assert.ok(
    covers.every((i) => i.src === '/upload/sample.webp' && i.loading === 'eager' && !i.placeholder),
  );
  assert.equal(
    requests.slice(start).some((url) => url.includes('gallery-thumbnail-worker')),
    false,
  );
  assert.ok(
    await evaluate(
      `document.querySelector('.home-auto-feed img[src="/upload/sample.webp"]').currentSrc.includes('/thumbnails/-/via-uri')`,
    ),
  );
  await evaluate(
    `(()=>{const image=document.querySelector('.home-auto-feed img[src="/upload/sample.webp"]');image.src='/upload/failure.webp';image.srcset='/apis/api.storage.halo.run/v1alpha1/thumbnails/-/via-uri?uri=%2Fupload%2Ffailure.webp&size=m 800w';})()`,
  );
  await until(
    `(()=>{const i=document.querySelector('.home-auto-feed img[src="/upload/failure.webp"]');return i?.naturalWidth>0&&!i.hasAttribute('srcset')})()`,
  );
  assert.deepEqual(errors, []);
  console.log(
    'PASS: homepage article covers select official responsive thumbnails without a worker or loading placeholder; failed thumbnail falls back to original.',
  );
}

async function runHeaderControls() {
  await send('Runtime.enable');
  await send('Page.enable');
  for (const width of [390, 1440]) {
    await send('Emulation.setDeviceMetricsOverride', {
      width,
      height: 1000,
      deviceScaleFactor: 1,
      mobile: width < 768,
    });
    for (const query of ['', '?hideLogin=1', '?hideLogin=1&signedIn=1']) {
      await send('Page.navigate', { url: origin + '/' + query });
      await until("!!document.querySelector('.header-actions')");
      assert.equal(await evaluate("!!document.querySelector('.account-entry')"), query === '');
      assert.equal(
        await evaluate("document.querySelectorAll('.header-actions button.round').length"),
        query === '' ? 2 : 1,
      );
      assert.equal(await evaluate("!!document.querySelector('.language-trigger')"), false);
    }
  }
  assert.deepEqual(errors, []);
  console.log(
    'PASS: login entry is visible by default and hidden for guests and signed-in users when configured, on mobile and desktop.',
  );
}

async function runThemeRoaming() {
  assert.ok(process.env.THEME_ROAMING_ASSET_DIR, 'Provide plugin 1.4.4 static files');
  await send('Runtime.enable');
  await send('Page.enable');
  await send('Page.navigate', { url: origin + '/' });
  await until('!!document.querySelector(".theme-roaming-anchor")');
  await evaluate(
    "(async()=>{const c=document.createElement('script');c.type='application/json';c.id='theme-roaming-config';c.textContent=JSON.stringify({catalogEndpoint:'/_roaming-test/catalog',selectedTheme:'theme-nuonuo',entryPosition:'auto',animation:'none'});document.head.append(c);await new Promise((resolve,reject)=>{const s=document.createElement('script');s.src='/_roaming-test/theme-roaming.js';s.onload=resolve;s.onerror=reject;document.body.append(s);});})()",
  );
  await until(
    '!!document.querySelector(".theme-roaming-anchor #theme-roaming-root")?.shadowRoot?.querySelector(".tr-trigger")',
  );
  for (const width of [390, 900, 1024, 1440, 2200, 3000]) {
    await send('Emulation.setDeviceMetricsOverride', {
      width,
      height: 1000,
      deviceScaleFactor: 1,
      mobile: width < 768,
    });
    if (width <= 900)
      await evaluate(
        "if(document.querySelector('.header-tools-trigger').getAttribute('aria-expanded')==='false')document.querySelector('.header-tools-trigger').click()",
      );
    for (const dark of [false, true]) {
      const mode = dark ? 'dark' : 'light';
      if (
        await evaluate('document.documentElement.dataset.serenityTheme !== ' + JSON.stringify(mode))
      )
        await evaluate(
          'document.querySelector(".header-actions > button.round:last-of-type").click()',
        );
      await pause(500);
      const pair = await evaluate(
        "(()=>{const r=document.getElementById('theme-roaming-root');return [r.shadowRoot.querySelector('.tr-trigger'),document.querySelector(innerWidth<=900?'.header-tools-trigger':'.header-actions > button.round:last-of-type')].map(e=>{const c=getComputedStyle(e),b=e.getBoundingClientRect();return {width:c.width,height:c.height,radius:c.borderRadius,border:c.borderTopWidth,top:b.top,bottom:b.bottom};});})()",
      );
      if (width <= 900) {
        assert.equal(pair[0].width, '32px');
        assert.equal(pair[0].height, '32px');
        assert.equal(pair[0].radius, '10px');
        assert.equal(pair[0].border, '1px');
      } else
        for (const key of ['width', 'height', 'radius', 'border'])
          assert.equal(pair[0][key], pair[1][key], width + ' ' + key);
      if (width > 900) {
        assert.ok(Math.abs(pair[0].top - pair[1].top) < 1, width + ' vertical alignment');
        assert.ok(Math.abs(pair[0].bottom - pair[1].bottom) < 1, width + ' bottom alignment');
      }
    }
    console.log('ROAMING PASS width=' + width);
  }
  await evaluate(
    "document.getElementById('theme-roaming-root').shadowRoot.querySelector('.tr-trigger').click()",
  );
  await until(
    "!!document.getElementById('theme-roaming-root').shadowRoot.querySelector('.tr-panel')",
  );
  assert.deepEqual(errors, []);
  console.log(
    'PASS: actual theme-roaming 1.4.4 trigger matches the light/dark control at six viewport sizes.',
  );
}

async function runMobileNavigation() {
  assert.ok(process.env.THEME_ROAMING_ASSET_DIR, 'Provide plugin 1.4.4 static files');
  await send('Runtime.enable');
  await send('Page.enable');
  async function tap(selector) {
    const point = await evaluate(
      `(()=>{const e=document.querySelector(${JSON.stringify(selector)}),r=e.getBoundingClientRect();return {x:r.left+r.width/2,y:r.top+r.height/2}})()`,
    );
    await send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [point] });
    await send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
    await pause(100);
  }
  for (const width of [390, 320, 620, 900]) {
    await send('Emulation.setDeviceMetricsOverride', {
      width,
      height: 850,
      deviceScaleFactor: 1,
      mobile: true,
    });
    await send('Page.navigate', { url: origin + '/?mobileNavigation=1' });
    await until("!!document.querySelector('[data-navigation-id=nav-archive]')");
    await evaluate(
      "(async()=>{const c=document.createElement('script');c.type='application/json';c.id='theme-roaming-config';c.textContent=JSON.stringify({catalogEndpoint:'/_roaming-test/catalog',selectedTheme:'theme-nuonuo',entryPosition:'auto',animation:'none'});document.head.append(c);await new Promise((resolve,reject)=>{const s=document.createElement('script');s.src='/_roaming-test/theme-roaming.js';s.onload=resolve;s.onerror=reject;document.body.append(s);});})()",
    );
    await until(
      "!!document.getElementById('theme-roaming-root')?.shadowRoot?.querySelector('.tr-trigger')",
    );
    for (const dark of [false, true]) {
      if (
        await evaluate(
          'document.documentElement.dataset.serenityTheme !== ' +
            JSON.stringify(dark ? 'dark' : 'light'),
        )
      )
        await evaluate("document.querySelector('.appearance-toggle').click()");
      await pause(650);
      assert.equal(
        await evaluate("getComputedStyle(document.querySelector('.header-actions')).display"),
        'none',
      );
      assert.ok(
        await evaluate(
          "(()=>{const t=document.querySelector('.header-tools-trigger').getBoundingClientRect(),b=document.querySelector('.brand').getBoundingClientRect();return t.right<=innerWidth&&b.right<=t.left+1})()",
        ),
        'Brand and collapsed tools fit',
      );
      console.log(
        'MOBILE STEP',
        width,
        dark ? 'dark' : 'light',
        await evaluate('location.pathname'),
      );
      const initial = await evaluate('location.href');
      await tap('[data-navigation-id=nav-archive]');
      await until("!!document.querySelector('.mobile-rail-popover')");
      assert.equal(
        await evaluate('location.href'),
        initial,
        'First touch opens children rather than navigating',
      );
      assert.ok(
        await evaluate(
          "(()=>{const p=document.querySelector('.mobile-rail-popover'),r=p.getBoundingClientRect(),rail=document.querySelector('.rail').getBoundingClientRect();return r.left>=0&&r.right<=innerWidth&&r.top>=0&&r.bottom<=rail.top&&document.elementFromPoint(r.left+30,r.top+30)?.closest('.mobile-rail-popover')===p})()",
        ),
        'Bottom submenu is visible above the navigation',
      );
      if (width === 390) {
        const shot = await send('Page.captureScreenshot', { format: 'png' });
        fs.writeFileSync(
          '.cache/nuonuo-mobile-subnav-' + (dark ? 'dark' : 'light') + '.png',
          Buffer.from(shot.data, 'base64'),
        );
      }
      await tap('.header-tools-trigger');
      await until("document.querySelector('.header-tools').classList.contains('is-open')");
      assert.equal(
        await evaluate("!!document.querySelector('.mobile-rail-popover')"),
        false,
        'Top and bottom menus are exclusive',
      );
      const tools = await evaluate(
        "(()=>{const r=document.querySelector('.header-actions').getBoundingClientRect();return {left:r.left,right:r.right,top:r.top,bottom:r.bottom}})()",
      );
      assert.ok(tools.left >= 0 && tools.right <= width && tools.top >= 0 && tools.bottom <= 850);
      assert.equal(
        await evaluate("getComputedStyle(document.querySelector('.rail-child-indicator')).display"),
        'none',
        'Mobile bottom arrow removed',
      );
      const stylePair = await evaluate(
        "(()=>{const host=document.getElementById('theme-roaming-root');return [...document.querySelectorAll('.header-actions .round > svg'),host.shadowRoot.querySelector('.tr-trigger')].map(e=>{const s=getComputedStyle(e),r=e.getBoundingClientRect();return {width:parseFloat(s.width),height:parseFloat(s.height),border:s.borderTopWidth,radius:s.borderTopLeftRadius,bg:s.backgroundColor,color:s.color,shadow:s.boxShadow,transform:s.transform}})})()",
      );
      for (const icon of stylePair) {
        assert.equal(icon.width, 32);
        assert.equal(icon.height, 32);
        assert.equal(icon.border, '1px');
        assert.equal(icon.radius, '10px');
        assert.equal(icon.bg, stylePair[0].bg);
        assert.equal(icon.color, stylePair[0].color);
        assert.equal(icon.shadow, 'none');
        // Parent rows may tilt, but all icon tiles retain identical layout dimensions.
      }
      const rowStyles = await evaluate(
        "Array.from(document.querySelectorAll('.header-actions .round, .header-actions .theme-roaming-anchor')).filter(e=>e.getBoundingClientRect().height>0).map(e=>{const r=e.getBoundingClientRect(),s=getComputedStyle(e);return {width:e.offsetWidth,height:e.offsetHeight,transform:s.transform}})",
      );
      assert.ok(
        rowStyles.every((r) => r.height === 48 && r.width === rowStyles[0].width),
        'Tool rows keep identical layout dimensions with shared hover styling',
      );
      if (width === 390) {
        const shot = await send('Page.captureScreenshot', { format: 'png' });
        fs.writeFileSync(
          '.cache/nuonuo-mobile-tools-' + (dark ? 'dark' : 'light') + '.png',
          Buffer.from(shot.data, 'base64'),
        );
      }
      await tap('.language-trigger');
      await until("!!document.querySelector('.language-panel')");
      assert.ok(
        await evaluate(
          "(()=>{const r=document.querySelector('.language-panel').getBoundingClientRect();return r.left>=0&&r.right<=innerWidth&&r.top>0&&r.bottom<=innerHeight})()",
        ),
        'Language card fits',
      );
      assert.ok(
        await evaluate(
          "(()=>{const e=document.querySelector('.language-back'),s=getComputedStyle(e);return !!e.querySelector('svg')&&parseFloat(s.borderTopWidth)>0&&s.boxShadow!=='none'&&e.getBoundingClientRect().height>=32})()",
        ),
        'Return control has theme button styling',
      );
      await tap('.language-back');
      await until("!document.querySelector('.language-panel')");
      const hoverPoint = await evaluate(
        "(()=>{const r=document.querySelector('.theme-roaming-anchor').getBoundingClientRect();return {x:r.right-30,y:r.top+r.height/2}})()",
      );
      await send('Input.dispatchMouseEvent', { type: 'mouseMoved', ...hoverPoint });
      await pause(220);
      assert.equal(
        await evaluate(
          "getComputedStyle(document.querySelector('.theme-roaming-anchor')).transform",
        ),
        'none',
        'Roaming panel ancestor never rotates',
      );
      await evaluate(
        "document.getElementById('theme-roaming-root').shadowRoot.querySelector('.tr-trigger').click()",
      );
      await until(
        "!!document.getElementById('theme-roaming-root').shadowRoot.querySelector('.tr-panel')",
      );
      await pause(250);
      assert.ok(
        await evaluate(
          "(()=>{const h=document.getElementById('theme-roaming-root'),r=h.shadowRoot.querySelector('.tr-panel').getBoundingClientRect();return r.left>=0&&r.right<=innerWidth&&r.top>0&&r.bottom<=innerHeight&&document.elementFromPoint(r.left+20,r.top+20)===h})()",
        ),
        'Roaming card is on-screen and hit-testable',
      );
      if (width === 390) {
        const shot = await send('Page.captureScreenshot', { format: 'png' });
        fs.writeFileSync(
          '.cache/nuonuo-mobile-roaming-' + (dark ? 'dark' : 'light') + '.png',
          Buffer.from(shot.data, 'base64'),
        );
      }
      await evaluate(
        "window.ThemeRoaming.close();document.querySelector('.header-tools-trigger').click()",
      );
      await until("!document.querySelector('.header-tools').classList.contains('is-open')");
      await tap('[data-navigation-id=nav-archive]');
      await tap('[data-navigation-id=nav-archive]');
      await until(
        "location.pathname==='/archives' && !document.querySelector('.mobile-rail-popover')",
      );
      assert.equal(await evaluate("new URL(location.href).searchParams.has('language')"), false);
      await tap('[data-navigation-id=nav-archive]');
      await tap('.mobile-rail-links button:last-child');
      await until(
        "location.pathname==='/moments' && !document.querySelector('.mobile-rail-popover')",
      );
      await evaluate("document.querySelector('.header-tools-trigger').click()");
      await until("document.querySelector('.header-tools').classList.contains('is-open')");
      await evaluate("document.body.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}))");
      await until("!document.querySelector('.header-tools').classList.contains('is-open')");
    }
    console.log(
      'MOBILE NAV PASS ' +
        width +
        ': real touches, first/second parent taps, child navigation, tools, language and roaming in both themes.',
    );
  }
  await send('Emulation.setDeviceMetricsOverride', {
    width: 390,
    height: 430,
    deviceScaleFactor: 1,
    mobile: true,
  });
  await send('Page.navigate', { url: origin + '/?mobileNavigation=long' });
  await until("!!document.querySelector('[data-navigation-id=nav-archive]')");
  await tap('[data-navigation-id=nav-archive]');
  assert.ok(
    await evaluate(
      "(()=>{const e=document.querySelector('.mobile-rail-links'),r=e.parentElement.getBoundingClientRect();e.scrollTop=9999;return e.scrollTop>0&&r.top>=0&&r.bottom<=innerHeight})()",
    ),
    'Long menus scroll in a short viewport',
  );
  await evaluate(
    "(async()=>{const c=document.createElement('script');c.type='application/json';c.id='theme-roaming-config';c.textContent=JSON.stringify({catalogEndpoint:'/_roaming-test/catalog?long=1',selectedTheme:'theme-nuonuo',entryPosition:'auto',animation:'none'});document.head.append(c);await new Promise((resolve,reject)=>{const s=document.createElement('script');s.src='/_roaming-test/theme-roaming.js';s.onload=resolve;s.onerror=reject;document.body.append(s);});})()",
  );
  await until(
    "!!document.getElementById('theme-roaming-root')?.shadowRoot?.querySelector('.tr-trigger')",
  );
  await tap('.header-tools-trigger');
  await evaluate("document.querySelector('.theme-roaming-anchor').click()");
  await until(
    "!!document.getElementById('theme-roaming-root').shadowRoot.querySelector('.tr-panel')",
  );
  await pause(250);
  assert.ok(
    await evaluate(
      "(()=>{const h=document.getElementById('theme-roaming-root'),p=h.shadowRoot.querySelector('.tr-panel'),c=h.shadowRoot.querySelector('.tr-panel__content'),r=p.getBoundingClientRect();c.scrollTop=9999;return c.scrollTop>0&&r.top>=0&&r.bottom<=innerHeight})()",
    ),
    'Long roaming catalog scrolls in a short viewport',
  );
  await evaluate('window.ThemeRoaming.close()');
  await send('Input.dispatchKeyEvent', { type: 'keyDown', key: 'Escape', code: 'Escape' });
  await until("!document.querySelector('.header-tools').classList.contains('is-open')");
  assert.equal(
    await evaluate("document.activeElement.classList.contains('header-tools-trigger')"),
    true,
  );
  await send('Emulation.setDeviceMetricsOverride', {
    width: 1440,
    height: 1000,
    deviceScaleFactor: 1,
    mobile: false,
  });
  await pause(200);
  assert.equal(await evaluate("!!document.querySelector('.mobile-rail-popover')"), false);
  assert.notEqual(
    await evaluate("getComputedStyle(document.querySelector('.header-actions')).display"),
    'none',
  );
  assert.deepEqual(errors, []);
  console.log('PASS: short viewport, responsive reset and desktop controls remain available.');
}

async function runDesktopMenus() {
  await send('Page.enable');
  await send('Runtime.enable');
  await send('Emulation.setDeviceMetricsOverride', {
    width: 1440,
    height: 1000,
    deviceScaleFactor: 1,
    mobile: false,
  });
  await send('Emulation.setEmulatedMedia', {
    features: [
      { name: 'hover', value: 'hover' },
      { name: 'pointer', value: 'fine' },
    ],
  });
  for (const route of ['/about', '/custom-one', '/custom-two']) {
    await send('Page.navigate', { url: origin + route + '?desktopMenus=1' });
    await until("!!document.querySelector('[data-navigation-id=projects]')");
    await evaluate(
      "document.querySelector('[data-navigation-id=projects]').parentElement.dispatchEvent(new MouseEvent('mouseover',{bubbles:true}))",
    );
    await until("!!document.querySelector('.demo-secondary-popover')");
    await pause(250);
    const states = await evaluate(
      "Array.from(document.querySelectorAll('.demo-secondary-popover button'),e=>({active:e.classList.contains('active'),shadow:getComputedStyle(e).boxShadow,transform:getComputedStyle(e).transform}))",
    );
    assert.equal(
      states.filter((e) => e.active).length,
      route === '/about' ? 0 : 1,
      'Only the actual custom URL is selected',
    );
    assert.ok(
      states.every((e) => e.shadow === 'none' && e.transform === 'none'),
      'No resting shadows even on the selected custom page',
    );
    const point = await evaluate(
      "(()=>{const r=document.querySelector('.demo-secondary-popover button:last-child').getBoundingClientRect();return {x:r.left+r.width/2,y:r.top+r.height/2}})()",
    );
    await send('Input.dispatchMouseEvent', { type: 'mouseMoved', ...point });
    await pause(250);
    assert.notEqual(
      await evaluate(
        "getComputedStyle(document.querySelector('.demo-secondary-popover button:last-child')).boxShadow",
      ),
      'none',
      'Shadow appears only under the pointer',
    );
    await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: 720, y: 400 });
  }
  assert.deepEqual(errors, []);
  console.log(
    'PASS: desktop custom URLs select one item, every group rests without shadow, pointer hover adds shadow.',
  );
}
