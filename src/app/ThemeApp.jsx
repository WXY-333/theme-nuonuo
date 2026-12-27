import { HeaderTools } from '../features/header-tools.jsx';
import { responsiveImageProps, fallbackOriginalImage } from '../features/responsive-images.js';
import {
  createUsePhotoDirectory,
  createUseGroupedPhotos,
  galleryGroupUrl,
} from '../features/gallery-groups.js';
import { fetchHaloPage, mountPageCommentSources } from '../runtime/navigation.js';
import { normalizeCollections } from '../runtime/collections.js';
import { contentLanguage, siteLogoUrl } from '../runtime/site.js';
import { plainText, normalizePost, readPostPaging, mapPagePosts } from '../runtime/posts.js';
/*
 * Nuonuo editable application source.
 * Copyright (c) 2026 Serenity.
 * Copyright (c) 2026 Wangxinyang.
 * SPDX-License-Identifier: GPL-3.0-only
 * Third-party dependencies keep their own licenses; see THIRD_PARTY_NOTICES.md.
 */
import * as React from 'react';
import * as jsxRuntime from 'react/jsx-runtime';
import { LazyMotion, AnimatePresence, m as Motion, useReducedMotion } from 'motion/react';
import {
  ActivityIcon,
  ArchiveIcon,
  ArrowDownToLineIcon,
  ArrowUpRightIcon,
  ArrowUpToLineIcon,
  AwardIcon,
  BadgeCheckIcon,
  BookMarkedIcon,
  BookOpenIcon,
  BookmarkIcon,
  BoxIcon,
  CalendarDaysIcon,
  CalendarIcon,
  CameraIcon,
  CheckIcon,
  ChevronDownIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ChevronUpIcon,
  CircleCheckIcon,
  ClapperboardIcon,
  Clock3Icon,
  ClockIcon,
  CodeXmlIcon,
  CodeIcon,
  CoffeeIcon,
  CompassIcon,
  CopyIcon,
  CpuIcon,
  DiscIcon,
  EarthIcon,
  ExternalLinkIcon,
  EyeIcon,
  FeatherIcon,
  FileTextIcon,
  FilterIcon,
  FishIcon,
  FolderGit2Icon,
  FolderOpenIcon,
  FolderTreeIcon,
  FootprintsIcon,
  Gamepad2Icon,
  GithubIcon,
  GlobeIcon,
  Grid2x2Icon,
  HardDriveIcon,
  HashIcon,
  HeadphonesIcon,
  HeartIcon,
  HouseIcon,
  ImageIcon,
  ImagesIcon,
  KeyboardIcon,
  LandmarkIcon,
  LaptopIcon,
  LayersIcon,
  LayoutGridIcon,
  LibraryBigIcon,
  LibraryIcon,
  Link2Icon,
  ListIcon,
  LoaderCircleIcon,
  LogInIcon,
  MailIcon,
  MapPinIcon,
  MessageCircleIcon,
  MessageSquareTextIcon,
  MessageSquareIcon,
  MonitorIcon,
  MoonIcon,
  Music2Icon,
  OrbitIcon,
  PackageOpenIcon,
  PauseIcon,
  PawPrintIcon,
  PinIcon,
  PlayIcon,
  PlusIcon,
  PuzzleIcon,
  QuoteIcon,
  RadioIcon,
  RefreshCwIcon,
  RocketIcon,
  RotateCcwIcon,
  RssIcon,
  SearchIcon,
  SendIcon,
  Share2Icon,
  ShieldCheckIcon,
  SmartphoneIcon,
  SparklesIcon,
  StarIcon,
  SunIcon,
  TagIcon,
  TagsIcon,
  TrendingUpIcon,
  TvIcon,
  UserRoundIcon,
  UserIcon,
  XIcon,
  ZoomInIcon,
} from '../components/icons.jsx';
import {
  captureArticleOrigin,
  restoreArticleOrigin,
  articleFromBootstrap,
} from '../features/article-overlay.js';
import { createUsePostPage, createUsePostNavigation } from '../features/post-data.js';
import { createDataPager, dataPageUrl, largestPage } from '../features/data-pager.js';
import { createUseProjectLikes, projectLikeKey } from '../features/project-likes.js';
import { friendAvatarProps, friendVisitTarget } from '../features/friend-links.js';
import { createFriendVisitDialog } from '../features/friend-visit-dialog.js';
import { themeAssetUrl } from '../features/theme-assets.js';
import { createUseHeroQuotes } from '../features/hero-quotes.js';
import { socialLinksFor } from '../features/social-email.js';
import { openHeaderSearch } from '../features/header-search.js';
import { LanguageSwitcher } from '../features/language-switcher.jsx';
import { createUseCommentAvatar } from '../features/comment-avatar.js';
import { createUseBangumis, createBangumiControls } from '../features/bangumi-library.js';
import { createUseFootprints, createFootprintMap } from '../features/footprints.js';
import { createLoadingImage } from '../features/image-loading.js';
import { createMomentFeed } from '../features/moment-paging.js';
import { createWeatherCard } from '../features/weather-card.js';
import { createHomeFeed } from '../features/home-feed.js';
import {
  mountPostComments,
  mountMomentComments,
  mountGuestbookComments,
} from '../features/post-comments.js';
import { prepareArticleImages, attachArticleImages } from '../features/article-images.js';
import { createUsePostVote } from '../features/post-upvote.js';
import { attachViewportModal } from '../features/viewport-modal.js';
import { createArchiveYear } from '../features/archive-paging.js';
import { createGalleryThumbnail } from '../features/gallery-thumbnails.js';
import '../features/quick-scroll.js';
import { matchArchiveColumns } from '../features/archive-columns.js';
import { createGalleryGrid, openGalleryImage } from '../features/gallery-viewer.js';
import { createWallpaper } from '../features/wallpaper.js';
import { createNowWidget, createHeroPhoto } from '../features/home-widgets.js';
import { createOnlineFooter } from '../features/online-footer.js';
import { openLinkApplication } from '../features/link-application.js';
import { fetchSteamProfile as serenityFetchSteamProfile } from '../features/steam-library.js';
function commentAuthorInfo(n, r) {
  return {
    owner: n,
    specOwner: r,
  };
}
function findComponentConfig(n, r) {
  return n?.map((u) => u.realNode ?? u).find((u) => u.component === r);
}
function orderedComponents(n, r, u = !0) {
  if (n == null) return r;
  if (!n.length) return u ? r : [];
  const c = new Set(r);
  const d = new Set();
  const f = [];
  n.forEach((x) => {
    const b = x.realNode ?? x;
    const h = b.component?.trim();
    !h || !c.has(h) || d.has(h) || (d.add(h), b.enabled !== !1 && f.push(h));
  });
  u &&
    r
      .filter((x) => !d.has(x))
      .forEach((x) => {
        const g = r.indexOf(x);
        const b = r
          .slice(0, g)
          .reverse()
          .find((N) => f.includes(N));
        if (b) {
          f.splice(f.indexOf(b) + 1, 0, x);
          return;
        }
        const h = r.slice(g + 1).find((N) => f.includes(N));
        h ? f.splice(f.indexOf(h), 0, x) : f.push(x);
      });
  return f;
}
let haloBootstrap = typeof window > 'u' ? void 0 : window.__SERENITY_HALO__;
const isHalo = !!haloBootstrap;
const siteInfo = haloBootstrap?.site;
const SiteDarkMode = React.createContext(false);
const authInfo = haloBootstrap?.auth ?? {
  authenticated: !1,
  username: '',
};
let pageSubjectName = haloBootstrap?.primary?.metadata?.name;
let currentHaloRoute = haloBootstrap?.route;
let pagePrimary = haloBootstrap?.primary ?? null;
function pageAllowsComments() {
  return pagePrimary?.spec?.allowComment === !0;
}
let menuItems = haloBootstrap?.menus ?? [];
function normalizeSinglePage(n) {
  if (n?.spec?.title)
    return {
      name: n.metadata?.name || n.spec.slug || 'page',
      title: n.spec.title,
      content: n.content?.content || n.content?.raw || '',
      cover: n.spec.cover || '',
      template: n.spec.template || 'page.html',
    };
}
let singlePage = normalizeSinglePage(
  haloBootstrap?.route === 'page' ? haloBootstrap.primary : null,
);
let siteStats = haloBootstrap?.stats;
let wishItems = haloBootstrap?.wishes ?? [];
function unwrapNode(n) {
  return n?.realNode ?? n;
}
const rawThemeConfig = haloBootstrap?.theme;
const profileComponentConfig = findComponentConfig(rawThemeConfig?.homeSidebarOrder, 'profile');
const nowComponentConfig = findComponentConfig(rawThemeConfig?.homeSidebarOrder, 'now');
const weatherComponentConfig = findComponentConfig(rawThemeConfig?.articlesSidebarOrder, 'weather');
const authorComponentConfig = findComponentConfig(rawThemeConfig?.postSidebarOrder, 'author');
const relatedComponentConfig = findComponentConfig(rawThemeConfig?.postContentOrder, 'related');
const themeConfig = rawThemeConfig
  ? {
      ...rawThemeConfig,
      sidebarNowText:
        nowComponentConfig?.manualText ??
        profileComponentConfig?.manualText ??
        rawThemeConfig.sidebarNowText,
      weatherEnabled: weatherComponentConfig?.enabled ?? rawThemeConfig.weatherEnabled,
      weatherApiKey: weatherComponentConfig?.apiKey ?? rawThemeConfig.weatherApiKey,
      weatherLocation: weatherComponentConfig?.location ?? rawThemeConfig.weatherLocation,
      articleSponsorQr: authorComponentConfig?.sponsorQr ?? rawThemeConfig.articleSponsorQr,
      articleSponsorTitle:
        authorComponentConfig?.sponsorTitle ?? rawThemeConfig.articleSponsorTitle,
      articleSponsorDescription:
        authorComponentConfig?.sponsorDescription ?? rawThemeConfig.articleSponsorDescription,
      postRelatedCount: relatedComponentConfig?.relatedCount ?? rawThemeConfig.postRelatedCount,
      headerBrand: unwrapNode(rawThemeConfig.headerBrand),
      homePage: unwrapNode(rawThemeConfig.homePage),
      articlesPage: unwrapNode(rawThemeConfig.articlesPage),
      archivePage: unwrapNode(rawThemeConfig.archivePage),
      topicsPage: unwrapNode(rawThemeConfig.topicsPage),
      seriesPage: unwrapNode(rawThemeConfig.seriesPage),
      indexPage: unwrapNode(rawThemeConfig.indexPage),
      lifePage: unwrapNode(rawThemeConfig.lifePage),
      momentsPage: unwrapNode(rawThemeConfig.momentsPage),
      galleryPage: unwrapNode(rawThemeConfig.galleryPage),
      collectionPage: unwrapNode(rawThemeConfig.collectionPage),
      equipmentPage: unwrapNode(rawThemeConfig.equipmentPage),
      projectsPage: unwrapNode(rawThemeConfig.projectsPage),
      neighborsPage: unwrapNode(rawThemeConfig.neighborsPage),
      starNewsPage: unwrapNode(rawThemeConfig.starNewsPage),
      linksPage: unwrapNode(rawThemeConfig.linksPage),
      guestbookPage: unwrapNode(rawThemeConfig.guestbookPage),
    }
  : void 0;
let astraHubStatus = haloBootstrap?.astraHubStatus ?? void 0;
let bangumiData = haloBootstrap?.bangumis ?? null;
let {
  categories,
  tags,
  equipmentGroups,
  photoGroups,
  photos,
  momentTotal,
  moments,
  curios,
  curioExhibit,
} = normalizeCollections(haloBootstrap);
let displayDomain = (n) => {
  try {
    return new URL(n, window.location.origin).hostname.replace(/^www\./i, '');
  } catch {
    return n.replace(/^https?:\/\//i, '').split('/')[0];
  }
};
function refreshPageCollections() {
  ({
    categories,
    tags,
    equipmentGroups,
    photoGroups,
    photos,
    momentTotal,
    moments,
    curios,
    curioExhibit,
  } = normalizeCollections(haloBootstrap));
  wishItems = haloBootstrap?.wishes ?? [];
  astraHubStatus = haloBootstrap?.astraHubStatus;
  siteStats = haloBootstrap?.stats;
}
function normalizeFriendLinks(n) {
  return n.flatMap((r) => {
    const u = r.spec?.displayName?.trim() || '未分组';
    return (r.links ?? []).flatMap((c) => {
      const d = c.spec?.displayName?.trim();
      const f = c.spec?.url?.trim();
      return !d || !f
        ? []
        : [
            {
              id: c.metadata?.name || `${u}-${d}`,
              name: d,
              url: f,
              logo: c.spec?.logo?.trim() || void 0,
              description: c.spec?.description?.trim() || '',
              category: u,
              domain: displayDomain(f),
            },
          ];
    });
  });
}
let rawLinkGroups = haloBootstrap?.linkGroups ?? [];
let friendLinks = normalizeFriendLinks(rawLinkGroups);
let linkCategories = ['全部', ...new Set(friendLinks.map((n) => n.category))];
function normalizeRecentComments(n) {
  return (n?.comments ?? []).map((r) => {
    const u = r.spec?.subjectRef?.name;
    const c = n?.posts?.find((g) => g.metadata?.name === u);
    const d = r.spec?.creationTime || r.metadata?.creationTimestamp;
    const f = d ? new Date(d) : null;
    const x = r.owner?.displayName || r.owner?.name || '访客';
    return {
      id: r.metadata?.name || `${u}-${d}`,
      author: x,
      content: plainText(r.spec?.content).slice(0, 80),
      avatar: commentAuthorInfo(r.owner, r.spec?.owner),
      date:
        f && !Number.isNaN(f.getTime())
          ? `${String(f.getMonth() + 1).padStart(2, '0')}-${String(f.getDate()).padStart(2, '0')}`
          : '',
      permalink: c?.status?.permalink,
    };
  });
}
let recentComments = normalizeRecentComments(haloBootstrap);
const useSerenityPostPage = createUsePostPage(React);
const useSerenityPostNavigation = createUsePostNavigation(React);
const SerenityDataPager = createDataPager(React, jsxRuntime);
let postPaging = readPostPaging(haloBootstrap);
function initialPosts(n) {
  return mapPagePosts(haloBootstrap, n);
}
function applyPageBootstrap(n) {
  haloBootstrap = n;
  window.__SERENITY_HALO__ = n;
  refreshPageCollections();
  pageSubjectName = n.primary?.metadata?.name;
  currentHaloRoute = n.route;
  pagePrimary = n.primary ?? null;
  n.menus && (menuItems = n.menus);
  singlePage = normalizeSinglePage(n.route === 'page' ? n.primary : null);
  postPaging = readPostPaging(n);
  recentComments = normalizeRecentComments(n);
  n.bangumis !== void 0 && (bangumiData = n.bangumis ?? null);
  rawLinkGroups = n.linkGroups ?? [];
  friendLinks = normalizeFriendLinks(rawLinkGroups);
  linkCategories = ['全部', ...new Set(friendLinks.map((r) => r.category))];
}
const pageAliases = {
  '/inkstream': 'articles',
  '/schedule': 'topics',
  '/watchlist': 'series',
  '/atlas': 'index',
  '/daybook': 'life',
  '/moments': 'moments',
  '/photos': 'gallery',
  '/keepsakes': 'collection',
  '/equipments': 'media',
  '/projects': 'tools',
  '/star-gallery': 'friends',
  '/friends-circle': 'news',
  '/links': 'links',
  '/guestbook': 'guestbook',
  '/about': 'about',
  '/serenity-lumen-articles': 'articles',
  '/serenity-lumen-topics': 'topics',
  '/serenity-lumen-series': 'series',
  '/serenity-lumen-index': 'index',
  '/serenity-lumen-life': 'life',
  '/serenity-lumen-moments': 'moments',
  '/serenity-lumen-gallery': 'gallery',
  '/serenity-lumen-collection': 'collection',
  '/serenity-lumen-equipments': 'media',
  '/serenity-lumen-projects': 'tools',
  '/serenity-lumen-star-gallery': 'friends',
  '/serenity-lumen-fishpond': 'news',
  '/serenity-lumen-links': 'links',
  '/serenity-lumen-guestbook': 'guestbook',
  '/serenity-lumen-about': 'about',
  '/lumen-inkstream': 'articles',
  '/lumen-schedule': 'topics',
  '/lumen-watchlist': 'series',
  '/lumen-atlas': 'index',
  '/lumen-daybook': 'life',
  '/lumen-whispers': 'moments',
  '/lumen-photologue': 'gallery',
  '/lumen-keepsakes': 'collection',
  '/lumen-workbench': 'media',
  '/lumen-forge': 'tools',
  '/lumen-nebula': 'friends',
  '/lumen-signals': 'news',
  '/lumen-companions': 'links',
  '/lumen-echoes': 'guestbook',
  '/lumen-portrait': 'about',
};
const pageIds = new Set([
  'home',
  'articles',
  'archive',
  'topics',
  'series',
  'index',
  'life',
  'moments',
  'gallery',
  'collection',
  'media',
  'tools',
  'friends',
  'news',
  'links',
  'guestbook',
  'about',
  'page',
]);
function pageFromUrl(n) {
  if (n)
    try {
      const u =
        (n instanceof URL ? n : new URL(n, window.location.origin)).pathname.replace(/\/$/, '') ||
        '/';
      return u === '/'
        ? 'home'
        : u === '/categories' || u === '/tags'
          ? 'index'
          : /^\/(?:categories|tags|authors)\//.test(u)
            ? 'articles'
            : /^\/archives(?:\/|$)/.test(u)
              ? 'archive'
              : pageAliases[u];
    } catch {
      return;
    }
}
function routeFromBootstrap(n, r, u = window.location.href) {
  if (!n) return null;
  if (n.route === 'post') {
    const f = n.primary ? normalizePost(n.primary) : r[0];
    return f
      ? {
          page: 'post',
          post: f,
        }
      : {
          page: 'articles',
        };
  }
  if (n.route === 'category' || n.route === 'tag' || n.route === 'author')
    return {
      page: 'articles',
    };
  const c = pageFromUrl(u);
  const d = n.route;
  return d && pageIds.has(d) && d !== 'home' && d !== 'page'
    ? {
        page: d,
      }
    : d === 'page'
      ? {
          page: c ?? 'page',
        }
      : {
          page: c ?? 'home',
        };
}
function initialRoute(n) {
  return haloBootstrap
    ? (routeFromBootstrap(haloBootstrap, n) ?? {
        page: 'home',
      })
    : {
        page: 'home',
      };
}
function matchLocation(n, r = window.location.href) {
  const u = r instanceof URL ? r : new URL(r, window.location.origin);
  const c = u.pathname.replace(/\/$/, '') || '/';
  const d = n.find((x) =>
    x.permalink
      ? (new URL(x.permalink, window.location.origin).pathname.replace(/\/$/, '') || '/') === c
      : !1,
  );
  if (d)
    return {
      page: 'post',
      post: d,
    };
  if (c === '/')
    return {
      page: 'home',
    };
  const f = pageFromUrl(u);
  return f
    ? {
        page: f,
      }
    : null;
}
const pagePaths = {
  home: '/',
  articles: '/inkstream',
  archive: '/archives',
  topics: '/schedule',
  series: '/watchlist',
  index: '/atlas',
  life: '/daybook',
  moments: '/moments',
  gallery: '/photos',
  collection: '/keepsakes',
  media: '/equipments',
  tools: '/projects',
  friends: '/star-gallery',
  news: '/friends-circle',
  links: '/links',
  guestbook: '/guestbook',
  about: '/about',
};
function pageHref(n) {
  return pagePaths[n];
}
const demoNavigation = [
  {
    id: 'home',
    label: '首页',
    icon: HouseIcon,
    target: 'home',
  },
  {
    id: 'articles',
    label: '文章',
    icon: BookOpenIcon,
    target: 'articles',
    children: [
      {
        id: 'archive',
        label: '归档',
        description: '沿着日期回去，看见文字替时间留下的痕迹。',
        icon: ArchiveIcon,
        target: 'archive',
      },
    ],
  },
  {
    id: 'topics',
    label: '日程',
    icon: CalendarDaysIcon,
    target: 'topics',
    children: [
      {
        id: 'series',
        label: '番册',
        description: '看过、正在看和仍想抵达的故事。',
        icon: ClapperboardIcon,
        target: 'series',
      },
      {
        id: 'index',
        label: '索引',
        description: '通过分类与标签快速定位全部内容。',
        icon: TagsIcon,
        target: 'index',
      },
    ],
  },
  {
    id: 'life',
    label: '生活',
    icon: ImagesIcon,
    target: 'life',
    children: [
      {
        id: 'moments',
        label: '片刻',
        description: '没能写成长文的心情，也值得有一个去处。',
        icon: QuoteIcon,
        target: 'moments',
      },
      {
        id: 'gallery',
        label: '相册',
        description: '照片替我们记住，那天的光落在哪里。',
        icon: ImagesIcon,
        target: 'gallery',
      },
    ],
  },
  {
    id: 'collection',
    label: '收藏',
    icon: LibraryBigIcon,
    target: 'collection',
    children: [
      {
        id: 'media',
        label: '装备库',
        description: '陪伴创作、工作与日常的设备档案。',
        icon: CpuIcon,
        target: 'media',
      },
      {
        id: 'tools',
        label: '项目集',
        description: '正在构建与已经完成的个人作品。',
        icon: FolderGit2Icon,
        target: 'tools',
      },
    ],
  },
  {
    id: 'friends',
    label: '邻星',
    icon: OrbitIcon,
    target: 'friends',
    children: [
      {
        id: 'news',
        label: '鱼塘',
        description: '由 AstraHub 聚合邻星文章，在本地友链与全网之间切换。',
        icon: RssIcon,
        target: 'news',
      },
      {
        id: 'links',
        label: '友链',
        description: '在辽阔网络里，认真生活也认真表达的人。',
        icon: Link2Icon,
        target: 'links',
      },
      {
        id: 'guestbook',
        label: '留言',
        description: '留下一句话，让某次相遇不只停在访问记录里。',
        icon: MessageSquareTextIcon,
        target: 'guestbook',
      },
    ],
  },
  {
    id: 'about',
    label: '关于',
    icon: UserRoundIcon,
    target: 'about',
  },
];
function menuLabel(n) {
  return (
    n.status?.displayName?.trim() ||
    n.displayName?.trim() ||
    n.spec?.displayName?.trim() ||
    '未命名菜单'
  );
}
function menuHref(n) {
  return n.status?.href?.trim() || n.spec?.href?.trim() || '';
}
function menuTarget(n) {
  const r = n.spec?.target;
  return typeof r == 'string' ? r : r?.value;
}
const defaultMenuIcons = {
  home: 'fa-solid fa-house',
  articles: 'fa-solid fa-book-open',
  archives: 'fa-solid fa-box-archive',
  topics: 'fa-solid fa-calendar-days',
  series: 'fa-solid fa-clapperboard',
  index: 'fa-solid fa-compass',
  categories: 'fa-solid fa-folder-tree',
  tags: 'fa-solid fa-tags',
  life: 'fa-solid fa-heart',
  moments: 'fa-solid fa-quote-left',
  gallery: 'fa-solid fa-images',
  collection: 'fa-solid fa-box-open',
  equipments: 'fa-solid fa-laptop',
  projects: 'fa-solid fa-diagram-project',
  neighbors: 'fa-solid fa-globe',
  fishpond: 'fa-solid fa-rss',
  links: 'fa-solid fa-link',
  guestbook: 'fa-solid fa-comments',
  about: 'fa-solid fa-user',
};
const pageIconKeys = {
  home: 'home',
  articles: 'articles',
  archive: 'archives',
  topics: 'topics',
  series: 'series',
  index: 'index',
  life: 'life',
  moments: 'moments',
  gallery: 'gallery',
  collection: 'collection',
  media: 'equipments',
  tools: 'projects',
  friends: 'neighbors',
  news: 'fishpond',
  links: 'links',
  guestbook: 'guestbook',
  about: 'about',
};
function configuredPageIcon(n) {
  if (!n) return;
  const u = (themeConfig?.navigationPageIcons ?? []).find((d) => {
    const f = d;
    return (f.realNode ?? f).page?.trim() === n;
  });
  return (u?.realNode ?? u)?.iconClass?.trim() || void 0;
}
function pageIcon(n) {
  return configuredPageIcon(n) ?? defaultMenuIcons[n];
}
function menuRouteKey(n) {
  const r = (b = '') => {
    const h = b.trim().toLowerCase();
    return h === '/' ? '/' : h.replace(/\/$/, '');
  };
  const u = r(menuHref(n)) || '/';
  const c = menuLabel(n).trim().toLowerCase();
  const d = n.metadata?.name?.trim().toLowerCase() || '';
  const x = (themeConfig?.navigationCustomIcons ?? []).find((b) => {
    const h = b;
    const N = h.realNode ?? h;
    const v = r(N.match);
    return !!v && (v === u || v === c || v === d);
  });
  return (x?.realNode ?? x)?.iconClass?.trim() || void 0;
}
function menuPageId(n) {
  const r = menuRouteKey(n);
  if (r) return r;
  const u = menuHref(n).trim().toLowerCase().split('#')[0].split('?')[0].replace(/\/$/, '') || '/';
  const d =
    (u === '/categories' ? 'categories' : u === '/tags' ? 'tags' : void 0) ??
    pageIconKeys[pageFromUrl(menuHref(n)) ?? 'page'];
  if (d) return pageIcon(d);
  const f = n.metadata?.annotations?.['roaming.serenity/icon']?.trim();
  return f || 'lucide:file-text';
}
function normalizeMenuItem(n, r) {
  const u = menuHref(n);
  const c = (n.children ?? []).map((d, f) => ({
    id: d.metadata?.name || `menu-${r + 1}-${f + 1}`,
    label: menuLabel(d),
    description: '',
    iconClass: menuPageId(d),
    target: pageFromUrl(menuHref(d)) ?? 'page',
    href: menuHref(d),
    openTarget: menuTarget(d),
  }));
  return {
    id: n.metadata?.name || `menu-${r + 1}`,
    label: menuLabel(n),
    iconClass: menuPageId(n),
    target: pageFromUrl(u) ?? 'page',
    href: u,
    openTarget: menuTarget(n),
    children: c,
  };
}
function createNavigationItems(n) {
  const r = n.map(normalizeMenuItem);
  const u = {
    id: 'home',
    label: '首页',
    iconClass: pageIcon('home'),
    target: 'home',
    href: '/',
  };
  return r.length
    ? r.some((d) => pageFromUrl(d.href) === 'home')
      ? r
      : [u, ...r]
    : isHalo
      ? [u]
      : [...demoNavigation];
}
let navigationItems = createNavigationItems(menuItems);
const normalizedHref = (n = '') => {
  const r = n.trim().toLowerCase().split('#')[0].split('?')[0];
  return r === '/' ? '/' : r.replace(/\/$/, '');
};
function findMenuByHref(n, r = '') {
  const u = navigationItems.flatMap((d) => [d, ...(d.children ?? [])]);
  const c = normalizedHref(r);
  if (c) {
    const d = u.find((f) => normalizedHref(f.href) === c);
    if (d) return d;
  }
  return u.find((d) => d.target === n);
}
function menuIconForPage(n) {
  const r = pageIconKeys[n];
  return r ? pageIcon(r) : void 0;
}
function setMenus(n) {
  navigationItems = createNavigationItems(n);
}
const demoPosts = [
  {
    id: 'minimalism',
    cover: '',
    category: '设计',
    tags: ['主题', '排版'],
    title: '简约不是减少，而是替重要的东西留一盏灯',
    excerpt: '有些页面不急着被记住，只想让读到这里的人，安静地把一句话带走。',
    date: '07月13日',
    views: 128,
    comments: 8,
    readTime: '6 分钟',
  },
  {
    id: 'maintainable-system',
    cover: '',
    category: '开发',
    tags: ['前端', '架构'],
    title: '把复杂的系统整理成可维护的结构',
    excerpt: '关于组件边界、数据流和长期维护的一些实践。',
    date: '07月08日',
    views: 96,
    comments: 5,
    readTime: '8 分钟',
  },
  {
    id: 'summer-evening',
    cover: '',
    category: '生活',
    tags: ['随笔'],
    title: '那个蝉鸣很响的下午，后来再也没有回来',
    excerpt: '冰汽水、旧风扇和外婆喊我回家吃饭的声音，被盛夏替我记了很多年。',
    date: '07月01日',
    views: 72,
    comments: 3,
    readTime: '4 分钟',
  },
  {
    id: 'after-reading',
    cover: '',
    category: '阅读',
    tags: ['阅读', '思考'],
    title: '合上书以后，有一句话陪我走了很远',
    excerpt: '书页会变黄，夹在里面的车票也会褪色，但被理解过的那一刻不会。',
    date: '06月24日',
    views: 83,
    comments: 4,
    readTime: '7 分钟',
  },
  {
    id: 'experience-details',
    cover: '',
    category: '开发',
    tags: ['前端', '体验', '细节'],
    title: '那些不容易被察觉，却决定体验的细节',
    excerpt: '动效、反馈、间距与节奏，共同构成界面里安静的秩序。',
    date: '06月17日',
    views: 114,
    comments: 6,
    readTime: '5 分钟',
  },
  {
    id: 'coast-walk',
    cover: '',
    category: '生活',
    tags: ['随笔', '摄影'],
    title: '沿着海岸慢慢走，直到天色替我们告别',
    excerpt: '那天没有说完的话，被海风吹散以后，反而记得更久。',
    date: '06月09日',
    views: 67,
    comments: 2,
    readTime: '4 分钟',
  },
  {
    id: 'whitespace',
    cover: '',
    category: '设计',
    tags: ['思考', '留白'],
    title: '留白不是空，它是内容呼吸的方式',
    excerpt: '好的留白会建立关系、强调重点，也让阅读变得从容。',
    date: '05月28日',
    views: 139,
    comments: 9,
    readTime: '6 分钟',
  },
];
const demoArticleBodies = {
  minimalism:
    '<h1>从删减开始</h1><p>先让内容重新呼吸。</p><h1>把重点留在视线里</h1><p>秩序来自克制。</p><h1>留白也在表达</h1>',
  'maintainable-system':
    '<h1>先划清组件边界</h1><h1>让数据只沿一个方向流动</h1><h1>为长期维护留下接口</h1>',
  'summer-evening': '<h1>蝉鸣最响的时候</h1><h1>旧风扇和冰汽水</h1><h1>后来没有回去的下午</h1>',
};
let currentPosts = initialPosts(
  demoPosts.map((n) => ({
    ...n,
    content: demoArticleBodies[n.id] ?? n.content,
  })),
);
function setCurrentPosts(n) {
  currentPosts = n;
}
const placeholderImages = ['', '', '', ''];
const pageDefinitions = {
  page: {
    title: '页面',
    description: '来自 Halo 后台的独立页面。',
  },
  articles: {
    title: '文章',
    description: '写下当时没能说清的话，也保存后来才懂得的事。',
  },
  topics: {
    title: '日程',
    description: '把正在发生和即将抵达的事情，安静地放进一周。',
  },
  series: {
    title: '番册',
    description: '把看过、正在看和仍想抵达的故事，收进同一本番册。',
  },
  index: {
    title: '索引',
    description: '通过分类与标签快速定位全部内容。',
  },
  life: {
    title: '生活',
    description: '文章之外，还有晚风、旧照片和普通日子的回声。',
  },
  moments: {
    title: '片刻',
    description: '没能写成长文的心情，也值得被好好收下。',
  },
  gallery: {
    title: '相册',
    description: '照片替我们记住，那天的光和没有说完的话。',
  },
  collection: {
    title: '收藏',
    description: '一首歌、一封信，以及多年后仍会想起的某一天。',
  },
  media: {
    title: '装备库',
    description: '陪伴创作、工作与日常的设备档案。',
  },
  tools: {
    title: '项目集',
    description: '正在构建与已经完成的个人作品。',
  },
  friends: {
    title: '邻星',
    description: '隔着屏幕，也能听见另一个人认真生活的回声。',
  },
  news: {
    title: '邻星鱼塘',
    description: '由 AstraHub 聚合邻星文章，也可以只查看本地友链的新鲜内容。',
  },
  links: {
    title: '友链',
    description: '在辽阔网络里，仍愿意慢慢写字的人。',
  },
  guestbook: {
    title: '留言',
    description: '留下一句话，让一次偶然到访有迹可循。',
  },
  about: {
    title: '关于',
    description: '认识记录者，也了解 Serenity-Lumen 本身。',
  },
};
const demoRecentComments = [
  {
    name: '前端',
    count: 14,
    span: 4,
  },
  {
    name: '设计',
    count: 9,
    span: 3,
  },
  {
    name: '生活',
    count: 8,
    span: 5,
  },
  {
    name: '架构',
    count: 7,
    span: 5,
  },
  {
    name: '随笔',
    count: 6,
    span: 4,
  },
  {
    name: '阅读',
    count: 5,
    span: 3,
  },
  {
    name: '灵感',
    count: 4,
    span: 7,
  },
  {
    name: '摄影',
    count: 3,
    span: 5,
  },
];
const demoArchiveComments = [
  {
    author: '小满',
    initial: '满',
    content: '读到旧风扇那一段，忽然想起外婆家的夏天。',
    time: '07-15',
  },
  {
    author: '北屿',
    initial: '北',
    content: '原来长大以后，最想念的是有人喊你回家吃饭。',
    time: '07-15',
  },
  {
    author: '林间',
    initial: '林',
    content: '书页里的车票，让我也翻出了抽屉里的那一张。',
    time: '07-14',
  },
  {
    author: '远山',
    initial: '山',
    content: '有些日子当时很普通，后来却怎么都忘不掉。',
    time: '07-13',
  },
  {
    author: '青禾',
    initial: '禾',
    content: '谢谢你替这些细小的事留了一盏灯。',
    time: '07-12',
  },
  {
    author: '朝雾',
    initial: '雾',
    content: '海风吹散的话，确实会在心里停很久。',
    time: '07-10',
  },
  {
    author: '南栀',
    initial: '栀',
    content: '像翻到一本旧相册，安静地坐了一会儿。',
    time: '07-08',
  },
];
const Oy = [
  {
    name: '北屿',
    domain: 'beiyu.dev',
    note: '前端与独立开发',
    avatar: 0,
    influence: '0.94',
    trust: '0.98',
    planets: 12,
  },
  {
    name: '青禾',
    domain: 'qinghe.me',
    note: '阅读与生活手札',
    avatar: 2,
    influence: '0.89',
    trust: '0.96',
    planets: 9,
  },
  {
    name: '远山',
    domain: 'farhill.cn',
    note: '影像与城市漫游',
    avatar: 1,
    influence: '0.92',
    trust: '0.97',
    planets: 11,
  },
  {
    name: '林间',
    domain: 'inwoods.blog',
    note: '设计和微小观察',
    avatar: 3,
    influence: '0.84',
    trust: '0.95',
    planets: 7,
  },
  {
    name: '朝雾',
    domain: 'morningmist.cn',
    note: '写作与阅读摘录',
    avatar: 2,
    influence: '0.88',
    trust: '0.93',
    planets: 8,
  },
  {
    name: '夜航船',
    domain: 'nightboat.cc',
    note: '独立开发与旧事',
    avatar: 1,
    influence: '0.91',
    trust: '0.97',
    planets: 10,
  },
  {
    name: '南栀',
    domain: 'nanzhi.me',
    note: '植物与缓慢生活',
    avatar: 3,
    influence: '0.82',
    trust: '0.94',
    planets: 6,
  },
  {
    name: '纸上春秋',
    domain: 'paperdays.cn',
    note: '年度阅读档案',
    avatar: 0,
    influence: '0.86',
    trust: '0.95',
    planets: 8,
  },
];
const u1 = [
  {
    site: '北屿',
    summary: '把零散笔记重新连接成可持续生长的知识网络。',
    title: '重新整理个人知识库',
    time: '12 分钟前',
    action: '打开原文',
    kind: 'article',
  },
  {
    site: '青禾',
    summary: '雨停以后，院子里的栀子花比昨天更亮了一点。',
    title: '雨后的栀子花开了',
    time: '1 小时前',
    action: '定位星球',
    kind: 'signal',
  },
  {
    site: '远山',
    summary: '从清晨到日落，收集十二段沿海列车窗外的光。',
    title: '沿海列车的十二个瞬间',
    time: '今天 09:24',
    action: '定位星球',
    kind: 'signal',
  },
];
const Ly = [
  {
    name: '北屿',
    domain: 'beiyu.dev',
    description: '关于前端、开源与长期维护。',
    category: '技术',
    avatar: 0,
  },
  {
    name: '青禾手札',
    domain: 'qinghe.me',
    description: '读书、植物和缓慢生活的记录。',
    category: '生活',
    avatar: 2,
  },
  {
    name: '远山集',
    domain: 'farhill.cn',
    description: '城市影像与旅行中的细小发现。',
    category: '影像',
    avatar: 1,
  },
  {
    name: '林间设计',
    domain: 'inwoods.blog',
    description: '界面设计、字体与产品观察。',
    category: '设计',
    avatar: 3,
  },
  {
    name: '夜航船',
    domain: 'nightboat.cc',
    description: '独立开发和互联网旧事。',
    category: '技术',
    avatar: 1,
  },
  {
    name: '纸上春秋',
    domain: 'paperdays.cn',
    description: '书影音、随笔与年度阅读档案。',
    category: '阅读',
    avatar: 2,
  },
];
const Uy = ['全部', '技术', '设计', '生活', '影像', '阅读'];
const demoGuestbookNotes = [
  {
    id: 8,
    author: '小满',
    content: '晚风和页面的留白都很舒服，像在安静地读一本小册子。',
    date: '07 · 15',
    tone: 1,
    type: '足迹',
  },
  {
    id: 7,
    author: '北屿',
    content: '从邻星星图过来，愿这里一直保留认真表达的声音。',
    date: '07 · 13',
    tone: 2,
    type: '祝福',
  },
  {
    id: 6,
    author: '青禾',
    content: '今天也有好好生活，路过时留下一枚夏天的书签。',
    date: '07 · 09',
    tone: 3,
    type: '树洞',
  },
  {
    id: 5,
    author: '远山',
    content: '照片里的海风好像真的吹到了屏幕这一边。',
    date: '07 · 02',
    tone: 4,
    type: '足迹',
  },
  {
    id: 4,
    author: '林间',
    content: '愿每一次认真写下的文字，都能在未来找到回应。',
    date: '06 · 28',
    tone: 5,
    type: '祝福',
  },
  {
    id: 3,
    author: '朝雾',
    content: '在这里停留了一会儿，带走了一点安静和灵感。',
    date: '06 · 21',
    tone: 6,
    type: '足迹',
  },
  {
    id: 2,
    author: '南栀',
    content: '最近也在学习把复杂的事情慢慢整理清楚。',
    date: '06 · 17',
    tone: 2,
    type: '树洞',
  },
  {
    id: 1,
    author: '纸上春秋',
    content: '读完文章才发现，原来我们都在保存相似的日常。',
    date: '06 · 09',
    tone: 4,
    type: '祝福',
  },
];
const demoPostSeasons = {
  minimalism: '小暑',
  'maintainable-system': '小暑',
  'summer-evening': '夏至',
  'after-reading': '夏至',
  'experience-details': '芒种',
  'coast-walk': '芒种',
  whitespace: '小满',
};
const solarTermDefinitions = [
  {
    date: '07.07',
    name: '小暑',
    count: 2,
  },
  {
    date: '06.21',
    name: '夏至',
    count: 2,
  },
  {
    date: '06.05',
    name: '芒种',
    count: 2,
  },
  {
    date: '05.21',
    name: '小满',
    count: 1,
  },
  {
    date: '05.05',
    name: '立夏',
    count: 0,
  },
  {
    date: '04.20',
    name: '谷雨',
    count: 0,
  },
  {
    date: '04.04',
    name: '清明',
    count: 0,
  },
  {
    date: '03.20',
    name: '春分',
    count: 0,
  },
  {
    date: '03.05',
    name: '惊蛰',
    count: 0,
  },
  {
    date: '02.18',
    name: '雨水',
    count: 0,
  },
  {
    date: '02.03',
    name: '立春',
    count: 0,
  },
  {
    date: '01.20',
    name: '大寒',
    count: 0,
  },
  {
    date: '01.05',
    name: '小寒',
    count: 0,
  },
  {
    date: '12.21',
    name: '冬至',
    count: 0,
  },
  {
    date: '12.07',
    name: '大雪',
    count: 0,
  },
  {
    date: '11.22',
    name: '小雪',
    count: 0,
  },
  {
    date: '11.07',
    name: '立冬',
    count: 0,
  },
  {
    date: '10.23',
    name: '霜降',
    count: 0,
  },
  {
    date: '10.08',
    name: '寒露',
    count: 0,
  },
  {
    date: '09.23',
    name: '秋分',
    count: 0,
  },
  {
    date: '09.07',
    name: '白露',
    count: 0,
  },
  {
    date: '08.23',
    name: '处暑',
    count: 0,
  },
  {
    date: '08.07',
    name: '立秋',
    count: 0,
  },
  {
    date: '07.22',
    name: '大暑',
    count: 0,
  },
];
Array.from(
  {
    length: 31,
  },
  (n, r) => {
    const u = r + 1;
    return {
      day: u,
      level:
        {
          2: 1,
          4: 2,
          5: 1,
          7: 3,
          8: 2,
          10: 1,
          12: 2,
          13: 3,
          15: 2,
          17: 1,
          19: 2,
          21: 3,
          23: 1,
          25: 2,
          27: 1,
          29: 2,
          31: 3,
        }[u] ?? 0,
    };
  },
);
const Vy = [
  {
    coverIndex: 2,
    meta: '1998 · 盛夏',
    title: '蝉鸣最响的那个下午',
    description: '旧相册里唯一没有看向镜头的一张照片，背面是外婆写下的日期。',
    tag: '#童年',
  },
  {
    coverIndex: 0,
    meta: '2004 · 春日',
    title: '旧木门前的第一张合影',
    description: '快门按下前大家都在说话，只有风把院子里的花吹向同一个方向。',
    tag: '#家人',
  },
  {
    coverIndex: 1,
    meta: '2012 · 海边',
    title: '海风把那年夏天吹得很远',
    description: '照片边缘已经有些褪色，但那天海水的声音仍然记得很清楚。',
    tag: '#远行',
  },
];
const $y = (n = new Date()) => {
  const r = n.getMonth() + 1;
  return r >= 3 && r <= 5
    ? '春日来信'
    : r >= 6 && r <= 8
      ? '夏日来信'
      : r >= 9 && r <= 11
        ? '秋日来信'
        : '冬日来信';
};
function postPageUrl(n) {
  if (currentHaloRoute === 'articles' && pagePrimary?.metadata?.name) return dataPageUrl(n);
  const r = window.location.pathname.replace(/\/page\/\d+\/?$/, '') || '/';
  const u = r === '/' ? '' : r.replace(/\/$/, '');
  return n === 1 ? u || '/' : `${u}/page/${n}`;
}
function PostPagination() {
  return (
    <SerenityDataPager
      listing={
        isHalo
          ? postPaging
          : {
              page: 1,
              size: 1,
              total: 8,
            }
      }
      pageUrl={postPageUrl}
      label="文章分页"
    />
  );
}
function EmptyState({ label = '暂无数据', hint: hint, className = '', icon: icon }) {
  return (
    <div className={`component-empty-state${className ? ` ${className}` : ''}`} role={'status'}>
      {icon ? (
        <span className={'component-empty-icon'} aria-hidden={'true'}>
          {icon}
        </span>
      ) : null}
      <span>{label}</span>
      {hint ? <small>{hint}</small> : null}
    </div>
  );
}
const WeatherCard = createWeatherCard(React, jsxRuntime, themeConfig);
const qm = {
  archive: ArchiveIcon,
  'book-marked': BookMarkedIcon,
  'book-open': BookOpenIcon,
  bookmark: BookmarkIcon,
  box: BoxIcon,
  camera: CameraIcon,
  calendar: CalendarDaysIcon,
  'calendar-days': CalendarDaysIcon,
  clapperboard: ClapperboardIcon,
  clock: Clock3Icon,
  'clock-3': Clock3Icon,
  compass: CompassIcon,
  cpu: CpuIcon,
  'folder-git': FolderGit2Icon,
  'folder-git-2': FolderGit2Icon,
  'folder-tree': FolderTreeIcon,
  file: FileTextIcon,
  'file-text': FileTextIcon,
  page: FileTextIcon,
  globe: EarthIcon,
  'globe-2': EarthIcon,
  heart: HeartIcon,
  home: HouseIcon,
  images: ImagesIcon,
  layers: LayersIcon,
  'layers-3': LayersIcon,
  library: LibraryBigIcon,
  'library-big': LibraryBigIcon,
  link: Link2Icon,
  'link-2': Link2Icon,
  'message-circle': MessageCircleIcon,
  'message-square-text': MessageSquareTextIcon,
  orbit: OrbitIcon,
  package: PackageOpenIcon,
  'package-open': PackageOpenIcon,
  quote: QuoteIcon,
  rss: RssIcon,
  sparkles: SparklesIcon,
  star: StarIcon,
  tags: TagsIcon,
  user: UserRoundIcon,
  'user-round': UserRoundIcon,
};
function ThemeIcon({ spec: spec, fallback: Fallback, size = 18 }) {
  if (spec?.startsWith('image:')) {
    const src = spec.slice(6);
    if (/^(https?:|data:image\/svg\+xml,)/i.test(src))
      return (
        <img
          src={src}
          alt={''}
          aria-hidden={true}
          width={size}
          height={size}
          style={{
            width: size,
            height: size,
            objectFit: 'contain',
            display: 'inline-block',
          }}
          referrerPolicy={'no-referrer'}
          onError={(event) => {
            event.currentTarget.hidden = true;
          }}
        />
      );
  }
  const c = spec?.trim() ?? '';
  const d = c.toLowerCase();
  const f = d.startsWith('lucide:')
    ? c
        .slice(c.indexOf(':') + 1)
        .trim()
        .toLowerCase()
    : qm[d]
      ? d
      : '';
  if (f) {
    const DynamicElement = qm[f];
    return DynamicElement ? (
      <DynamicElement className={'navigation-svg-icon'} size={size} aria-hidden={'true'} />
    ) : null;
  }
  if (c.toLowerCase().startsWith('emoji:')) {
    const x = c.slice(c.indexOf(':') + 1).trim();
    return x ? (
      <span className={'navigation-emoji-icon'} aria-hidden={'true'}>
        {x}
      </span>
    ) : null;
  }
  return c ? (
    <i className={`navigation-font-icon ${c}`} aria-hidden={'true'} />
  ) : Fallback ? (
    <Fallback className={'navigation-svg-icon'} size={size} aria-hidden={'true'} />
  ) : null;
}
const d1 = {
  home: 1,
  articles: 2,
  archive: 3,
  topics: 4,
  series: 5,
  index: 7,
  life: 8,
  moments: 9,
  gallery: 10,
  collection: 11,
  media: 12,
  tools: 13,
  friends: 14,
  news: 15,
  links: 16,
  guestbook: 17,
  about: 18,
  page: 19,
};
const Ky = Object.keys(d1).length + 1;
function _DynamicElement({ icon: icon, page: page, title: title }) {
  const c = typeof window > 'u' ? '' : window.location.pathname;
  const d = findMenuByHref(page, c);
  const f = d?.iconClass ?? menuIconForPage(page);
  const x = d?.icon ? (
    <ThemeIcon spec={f} fallback={d.icon} size={19} />
  ) : f === void 0 ? (
    icon
  ) : (
    <ThemeIcon spec={f} size={19} />
  );
  return (
    <header className={'archive-page-title archive-page-title-detail'}>
      <span className={'archive-title-chip'} aria-hidden={'true'} />
      <span className={'archive-title-icon'}>{x}</span>
      <h1>{title}</h1>
      <span className={'archive-title-rule'} aria-hidden={'true'} />
      <span className={'archive-title-page'} aria-hidden={'true'}>
        <b>{String(d1[page]).padStart(2, '0')}</b>
        <i>{'/'}</i>
        <span>{String(Ky).padStart(2, '0')}</span>
      </span>
      <span className={'archive-title-crop'} aria-hidden={'true'} />
    </header>
  );
}
const DynamicElement = () => null;
const Jt = ({ className = 'w-4 h-4' }) => (
  <svg viewBox={'0 0 24 24'} fill={'currentColor'} className={`inline-block ${className}`}>
    <path
      d={
        'M12 12.5c-2.4 0-4.5 1.5-4.5 3.5 0 1.8 1.5 3.2 3.2 3.2.8 0 1.5-.3 2.1-.8.6.5 1.3.8 2.1.8 1.7 0 3.2-1.4 3.2-3.2 0-2-2.1-3.5-4.5-3.5z'
      }
    />
    <circle cx={'6.5'} cy={'11.5'} r={'1.8'} />
    <circle cx={'10.2'} cy={'8.2'} r={'2'} />
    <circle cx={'14.8'} cy={'8.2'} r={'2'} />
    <circle cx={'18.5'} cy={'11.5'} r={'1.8'} />
  </svg>
);
const Jy = ({ className = 'w-4 h-4' }) => (
  <svg viewBox={'0 0 24 24'} fill={'currentColor'} className={`inline-block ${className}`}>
    <path d={'M12 0L14.59 9.41L24 12L14.59 14.59L12 24L9.41 14.59L0 12L9.41 9.41L12 0Z'} />
  </svg>
);
const Py = ({ className = 'w-4 h-4' }) => (
  <svg viewBox={'0 0 100 100'} fill={'currentColor'} className={`inline-block ${className}`}>
    <path
      d={
        'M50 40 C30 10, 10 40, 40 50 C10 60, 30 90, 50 60 C70 90, 90 60, 60 50 C90 40, 70 10, 50 40 Z'
      }
    />
    <circle cx={'50'} cy={'50'} r={'8'} fill={'#F472B6'} />
  </svg>
);
const Wy = ({ className = 'w-4 h-4', filled = !0 }) => (
  <svg
    viewBox={'0 0 24 24'}
    fill={filled ? 'currentColor' : 'none'}
    stroke={'currentColor'}
    strokeWidth={'2'}
    strokeLinecap={'round'}
    strokeLinejoin={'round'}
    className={`inline-block ${className}`}
  >
    <path
      d={
        'M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z'
      }
    />
  </svg>
);
const Iy = ({ type: type, position: position, className = '' }) => {
  if (type === 'none') return null;
  const c = {
    'top-left': '-top-2 -left-2 z-20',
    'top-right': '-top-2 -right-2 z-20',
    'bottom-left': '-bottom-2 -left-2 z-20',
    'bottom-right': '-bottom-2 -right-2 z-20',
  };
  const d = () => {
    switch (position) {
      case 'top-right':
        return 'rotate-90';
      case 'bottom-right':
        return 'rotate-180';
      case 'bottom-left':
        return '-rotate-90';
      default:
        return 'rotate-0';
    }
  };
  return (
    <div
      className={`absolute z-20 pointer-events-none transition-transform duration-300 hover:scale-125 ${c[position]} ${className}`}
    >
      {type === 'catPaws' && (
        <div
          className={
            'w-8 h-8 md:w-9 md:h-9 text-rose-500 drop-shadow-md flex items-center justify-center bg-pink-50 dark:bg-slate-800 rounded-full p-1.5 border-2 border-slate-800 shadow-[2px_2px_0px_#000]'
          }
        >
          <Jt className={'w-full h-full text-rose-500 dark:text-pink-300'} />
        </div>
      )}
      {type === 'ribbons' && (
        <div className={`w-8 h-8 text-pink-400 drop-shadow-sm ${d()}`}>
          <Py className={'w-full h-full'} />
        </div>
      )}
      {type === 'magicStars' && (
        <div className={'w-7 h-7 text-amber-300 animate-pulse drop-shadow-md'}>
          <Jy className={'w-full h-full'} />
        </div>
      )}
      {type === 'bearEars' && (
        <div className={'w-8 h-8 text-amber-200 dark:text-amber-700 drop-shadow-sm'}>
          <svg viewBox={'0 0 24 24'} fill={'currentColor'} className={'w-full h-full'}>
            <path
              d={
                'M6 12c-2.2 0-4-1.8-4-4s1.8-4 4-4 4 1.8 4 4-1.8 4-4 4zm12 0c-2.2 0-4-1.8-4-4s1.8-4 4-4 4 1.8 4 4-1.8 4-4 4z'
              }
            />
          </svg>
        </div>
      )}
    </div>
  );
};
const _DynamicElement7 = ({ text: text, subtext: subtext, icon: icon }) => (
  <div
    className={
      'relative inline-flex items-center gap-1.5 px-3 py-1.5 bg-gradient-to-br from-pink-100 to-rose-200 dark:from-rose-950 dark:to-pink-900 border-2 border-dashed border-pink-300 dark:border-pink-700 rounded-xl text-xs font-bold text-pink-700 dark:text-pink-200 shadow-sm transform -rotate-1 hover:rotate-0 transition-transform'
    }
  >
    <div
      className={
        'absolute -left-1.5 top-1/2 -translate-y-1/2 w-3 h-3 bg-white dark:bg-slate-900 rounded-full'
      }
    />
    <div
      className={
        'absolute -right-1.5 top-1/2 -translate-y-1/2 w-3 h-3 bg-white dark:bg-slate-900 rounded-full'
      }
    />
    {icon && <span className={'shrink-0'}>{icon}</span>}
    <div className={'flex flex-col items-center justify-center'}>
      <span>{text}</span>
      {subtext && <span className={'text-[10px] opacity-75 font-normal'}>{subtext}</span>}
    </div>
  </div>
);
const Tape = ({ className = 'w-16 h-5', color = 'bg-pink-300/70 dark:bg-pink-600/60' }) => (
  <div
    className={`absolute z-20 pointer-events-none transform -rotate-6 backdrop-blur-[1px] shadow-sm border-t border-b border-white/40 ${color} ${className}`}
    style={{
      clipPath: 'polygon(0% 10%, 5% 0%, 95% 0%, 100% 15%, 98% 85%, 92% 100%, 8% 100%, 0% 85%)',
    }}
  />
);
const Oa = ({ className = 'w-5 h-8 text-pink-400' }) => (
  <svg
    viewBox={'0 0 24 32'}
    fill={'none'}
    stroke={'currentColor'}
    strokeWidth={'2.5'}
    strokeLinecap={'round'}
    strokeLinejoin={'round'}
    className={`inline-block ${className}`}
  >
    <path d={'M12 2v20a5 5 0 0 0 10 0V8a3 3 0 0 0-6 0v12a1 1 0 0 0 2 0V10'} />
  </svg>
);
const useCommentAvatar = createUseCommentAvatar(React);
function CommentAvatar({ author: author, avatar: avatar }) {
  const [u, c] = React.useState([]);
  const d = useCommentAvatar(avatar).find((url) => !u.includes(url));
  const f = typeof author === 'string' && author.trim() ? author.trim() : '\u8bbf\u5ba2';
  const x = Array.from(f)[0].toLocaleUpperCase();
  return (
    <span
      className={'comment-avatar writing-comment-avatar'}
      role={'img'}
      aria-label={`${f}\u7684\u5934\u50cf`}
    >
      <span aria-hidden={!0}>{x}</span>
      {d && u !== d ? (
        <img
          src={d}
          alt={''}
          loading={'eager'}
          decoding={'async'}
          referrerPolicy={'no-referrer'}
          onError={() => c((previous) => [...previous, d])}
        />
      ) : null}
    </span>
  );
}
const SerenityArchiveYear = createArchiveYear(React, jsxRuntime);
function ArticlesPage({ runtime: runtime }) {
  const { route: route, openPost: openPost } = runtime;
  const articlesConfig = themeConfig?.articlesPage;
  const pageConfig = route.page === 'archive' ? themeConfig?.archivePage : articlesConfig;
  const taxonomyKind =
    currentHaloRoute === 'category' || currentHaloRoute === 'tag' ? currentHaloRoute : void 0;
  const taxonomyName = pagePrimary?.spec?.displayName?.trim() || pagePrimary?.spec?.title?.trim();
  const description = pagePrimary?.spec?.description?.trim();
  const totalPosts = pagePrimary?.status?.postCount ?? postPaging?.total ?? currentPosts.length;
  const taxonomySlug = pagePrimary?.spec?.slug?.trim() || pagePrimary?.metadata?.name || '';
  const pageHeading =
    taxonomyName ||
    (route.page === 'archive'
      ? pageConfig?.title?.trim() || '归档'
      : pageConfig?.title?.trim() || '文章');
  const pageKind = route.page === 'archive' ? 'archive' : 'articles';
  const HeadingIcon = pageKind === 'articles' ? BookOpenIcon : ArchiveIcon;
  const taxonomyIcon = pageIcon(taxonomyKind === 'category' ? 'categories' : 'tags');
  const comments = (isHalo ? recentComments : demoArchiveComments).slice(
    0,
    Math.max(
      1,
      Math.min(
        20,
        Math.floor(
          Number(
            findComponentConfig(themeConfig?.articlesSidebarOrder, 'comments')?.recentCommentCount,
          ) || 3,
        ),
      ),
    ),
  );
  const sidebarOrder = orderedComponents(
    themeConfig?.articlesSidebarOrder,
    ['weather', 'comments', 'timeline'],
    !1,
  );
  const sortedSolarTerms = solarTermDefinitions
    .map((M, L) => {
      const [ee, re] = M.date.split('.').map(Number);
      return {
        index: L,
        marker: ee * 100 + re,
      };
    })
    .sort((M, L) => M.marker - L.marker);
  const solarTermIndex = (M) => {
    if (!M) return -1;
    const L = new Date(M);
    if (Number.isNaN(L.getTime())) return -1;
    const ee = (L.getMonth() + 1) * 100 + L.getDate();
    let re = sortedSolarTerms[sortedSolarTerms.length - 1];
    for (const pe of sortedSolarTerms) {
      if (pe.marker > ee) break;
      re = pe;
    }
    return re.index;
  };
  const solarTermCounts = solarTermDefinitions.map((M, L) => ({
    ...M,
    count: currentPosts.filter((ee) => solarTermIndex(ee.publishedAt) === L).length,
  }));
  const solarTerms = isHalo ? solarTermCounts : solarTermDefinitions;
  const postSolarTerm = (M, L) => {
    if (!isHalo) return demoPostSeasons[M];
    const ee = solarTermIndex(L);
    return ee >= 0 ? solarTermDefinitions[ee].name : '未定';
  };
  const firstYear =
    currentPosts
      .map((M) => (M.publishedAt ? new Date(M.publishedAt).getFullYear() : 0))
      .find((M) => M > 0) || new Date().getFullYear();
  const pageTags = React.useMemo(
    () => Array.from(new Set(currentPosts.flatMap((M) => M.tags))),
    [currentPosts],
  );
  const postsByYear = React.useMemo(
    () =>
      currentPosts.reduce((M, L) => {
        const ee = new Date(L.publishedAt || L.date);
        const re = Number.isNaN(ee.getTime()) ? String(firstYear) : String(ee.getFullYear());
        (M[re] ??= []).push(L);
        return M;
      }, {}),
    [firstYear, currentPosts],
  );
  return route.page === 'archive' ? (
    <section className={'writing-center-page archive-space-page space-y-8 animate-fade-in'}>
      <header
        className={
          'relative overflow-hidden bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-[28px_16px_24px_18px] border-2 border-slate-800 dark:border-pink-300/80 shadow-[6px_6px_0px_#f472b6] dark:shadow-[6px_6px_0px_#9d174d]'
        }
      >
        <Tape className={'-top-3 left-10 w-24 h-6 bg-pink-300/90 dark:bg-pink-600/80'} />
        <Tape className={'-top-3 right-12 w-20 h-5 bg-amber-200/90 dark:bg-amber-400/80'} />
        <div className={'flex flex-col md:flex-row md:items-center justify-between gap-6'}>
          <div className={'space-y-2'}>
            <div
              className={
                'inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-100 dark:bg-slate-800 border border-slate-800 font-extrabold text-xs text-rose-600 dark:text-pink-300 shadow-[1.5px_1.5px_0px_#000]'
              }
            >
              <CompassIcon className={'w-3.5 h-3.5 text-rose-500'} />
              <span>{'时光 · ARCHIVE'}</span>
              <span
                className={
                  'font-mono text-[10px] bg-white dark:bg-slate-900 px-1.5 rounded-full border border-slate-800'
                }
              >
                {postPaging?.total ?? currentPosts.length}
                {' 篇'}
              </span>
            </div>
            <h1
              className={
                'text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-pink-100 font-serif flex items-center gap-2'
              }
            >
              <span>{pageConfig?.title?.trim() || '时间归档'}</span>
              <DynamicElement className={'w-6 h-6 animate-spin-slow text-pink-400'} />
            </h1>
            <p className={'text-xs sm:text-sm text-slate-600 dark:text-slate-300 font-sans italic'}>
              {themeConfig?.archivePage?.description?.trim() ||
                '“把散落的时间连成线，每一页都是成长的烙印。”'}
            </p>
          </div>
          <div
            className={
              'flex items-center gap-3 bg-amber-50 dark:bg-slate-800 p-3 rounded-2xl border-2 border-slate-800 shadow-[3px_3px_0px_#f59e0b]'
            }
          >
            <span className={'text-center px-2 border-r border-slate-300 dark:border-slate-700'}>
              <b className={'block text-lg font-black text-rose-600 dark:text-pink-300 font-mono'}>
                {postPaging?.total ?? currentPosts.length}
              </b>
              <small className={'text-[10px] text-slate-500 font-bold'}>{'文章'}</small>
            </span>
            <span className={'text-center px-2 border-r border-slate-300 dark:border-slate-700'}>
              <b className={'block text-lg font-black text-rose-600 dark:text-pink-300 font-mono'}>
                {Object.keys(postsByYear).length}
              </b>
              <small className={'text-[10px] text-slate-500 font-bold'}>{'年份'}</small>
            </span>
            <span className={'text-center px-2'}>
              <b className={'block text-lg font-black text-rose-600 dark:text-pink-300 font-mono'}>
                {isHalo ? (siteStats?.tag ?? tags.length) : pageTags.length}
              </b>
              <small className={'text-[10px] text-slate-500 font-bold'}>{'标签'}</small>
            </span>
          </div>
        </div>
      </header>
      <div className={'latest-layout'}>
        <div className={'space-y-10'}>
          {Object.entries(postsByYear)
            .sort(([M], [L]) => Number(L) - Number(M))
            .map(([M, L]) => (
              <SerenityArchiveYear
                key={M}
                year={M}
                posts={L}
                listing={isHalo ? postPaging : null}
                pageUrl={postPageUrl}
                renderArticle={(ee) => (
                  <article
                    key={ee.id}
                    className={'relative group cursor-pointer'}
                    onClick={() => openPost(ee)}
                  >
                    <span className={'timeline-paw-node archive-paw-marker'} aria-hidden={'true'}>
                      <Jt className={'timeline-paw-icon'} />
                    </span>
                    <div
                      className={
                        'relative overflow-hidden bg-white dark:bg-slate-900 p-4 sm:p-5 rounded-[22px_14px_20px_16px] border-2 border-slate-800 dark:border-pink-300/80 shadow-[4px_4px_0px_#f472b6] dark:shadow-[4px_4px_0px_#9d174d] hover:shadow-[7px_7px_0px_#fb7185] hover:-translate-y-1 transition-all duration-300'
                      }
                    >
                      <span
                        className={
                          'absolute right-4 bottom-2 text-4xl sm:text-5xl font-black font-serif text-pink-200/40 dark:text-pink-900/40 select-none pointer-events-none'
                        }
                      >
                        {postSolarTerm(ee.id, ee.publishedAt)}
                      </span>
                      <div
                        className={
                          'flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 relative z-10'
                        }
                      >
                        <div className={'space-y-2 flex-1 min-w-0'}>
                          <div className={'flex items-center gap-2 flex-wrap'}>
                            <span
                              className={
                                'text-xs font-mono font-black text-rose-600 dark:text-pink-300 bg-rose-50 dark:bg-slate-800 px-2.5 py-0.5 rounded-full border border-slate-800 shadow-[1px_1px_0px_#000]'
                              }
                            >
                              {ee.date}
                            </span>
                            <span
                              className={
                                'text-[10px] font-extrabold px-2.5 py-0.5 rounded-full bg-sky-100 text-sky-800 dark:bg-sky-950 dark:text-sky-200 border border-slate-800 shadow-[1px_1px_0px_#000]'
                              }
                            >
                              {ee.category}
                            </span>
                            {ee.tags.slice(0, 2).map((re) => (
                              <span
                                key={re}
                                className={'text-[10px] font-bold text-slate-500 font-mono'}
                              >
                                {'#'}
                                {re}
                              </span>
                            ))}
                          </div>
                          <h2
                            className={
                              'text-base font-extrabold text-slate-900 dark:text-pink-100 group-hover:text-rose-500 transition-colors line-clamp-1 font-serif'
                            }
                          >
                            {ee.title}
                          </h2>
                          <p
                            className={
                              'text-xs text-slate-600 dark:text-slate-300 line-clamp-2 leading-relaxed'
                            }
                          >
                            {ee.excerpt}
                          </p>
                        </div>
                        <div
                          className={
                            'flex sm:flex-col items-center sm:items-end justify-between w-full sm:w-auto gap-2 text-xs text-slate-400 font-mono shrink-0 pt-2 sm:pt-0'
                          }
                        >
                          <span className={'flex items-center gap-2 font-bold text-[11px]'}>
                            <Clock3Icon className={'w-3 h-3 text-rose-400'} />
                            {ee.readTime}
                            <EyeIcon className={'w-3 h-3 text-rose-400'} />
                            {ee.views}
                          </span>
                          <span
                            className={
                              'w-7 h-7 rounded-full bg-slate-900 text-amber-300 border border-slate-800 group-hover:bg-rose-500 group-hover:text-white flex items-center justify-center transition-colors shadow-[1.5px_1.5px_0px_#000]'
                            }
                          >
                            <ArrowUpRightIcon className={'w-4 h-4'} />
                          </span>
                        </div>
                      </div>
                    </div>
                  </article>
                )}
              />
            ))}
          {currentPosts.length ? null : (
            <EmptyState className={'is-large panel'} label={'暂无归档文章'} />
          )}
          <PostPagination />
        </div>
        <aside
          className={'space-y-6 archive-side-flow archive-layout-side'}
          ref={matchArchiveColumns}
        >
          {sidebarOrder.includes('weather') ? (
            <WeatherCard className={'archive-configured-weather'} />
          ) : null}
          <section
            className={
              'relative overflow-hidden bg-white dark:bg-slate-900 p-5 rounded-[22px_14px_20px_16px] border-2 border-slate-800 dark:border-pink-300/80 shadow-[4px_4px_0px_#f472b6]'
            }
            aria-label={'最新评论'}
          >
            <header
              className={'flex items-center gap-2 pb-3 border-b-2 border-dashed border-pink-100'}
            >
              <MessageSquareIcon className={'w-4 h-4 text-rose-500'} />
              <h3 className={'font-extrabold text-sm font-serif'}>{'最新评论'}</h3>
            </header>
            <div className={'space-y-3.5 pt-3'}>
              {comments.map((M) => (
                <a
                  key={'id' in M ? M.id : `${M.author}-${M.time}`}
                  href={'permalink' in M ? (M.permalink ?? '#') : '#'}
                  className={
                    'block p-2.5 rounded-xl bg-pink-50/60 dark:bg-slate-800/60 border border-pink-100 hover:border-rose-400 transition-colors'
                  }
                  onClick={(L) => {
                    (!('permalink' in M) || !M.permalink) && L.preventDefault();
                  }}
                >
                  <span className={'flex items-center justify-between gap-2'}>
                    <span className={'flex min-w-0 items-center gap-2'}>
                      <CommentAvatar author={M.author} avatar={'avatar' in M ? M.avatar : void 0} />
                      <strong className={'text-xs truncate'}>{M.author}</strong>
                    </span>
                    <time className={'text-[10px] font-mono text-slate-400'}>
                      {'time' in M ? M.time : M.date}
                    </time>
                  </span>
                  <p
                    className={
                      'text-xs text-slate-600 dark:text-slate-300 mt-1.5 line-clamp-2 pl-2 border-l-2 border-rose-300'
                    }
                  >
                    {M.content}
                  </p>
                </a>
              ))}
              {comments.length ? null : <EmptyState label={'暂无评论数据'} />}
            </div>
          </section>
          <section
            className={
              'solar-term-widget relative overflow-hidden bg-white dark:bg-slate-900 p-5 rounded-[22px_14px_20px_16px] border-2 border-slate-800 dark:border-pink-300/80 shadow-[4px_4px_0px_#f472b6]'
            }
            aria-label={'节气时间线'}
          >
            <header className={'flex items-center pb-3 border-b-2 border-dashed border-pink-100'}>
              <span className={'flex items-center gap-2'}>
                <SunIcon className={'w-3.5 h-3.5 text-amber-500'} />
                <h3 className={'font-extrabold text-xs font-serif'}>{'节气时间线'}</h3>
              </span>
            </header>
            <div className={'custom-scrollbar h-[242px] space-y-2 overflow-y-auto pr-1 pt-3'}>
              {solarTerms.map((M) => (
                <a
                  key={M.name}
                  href={'#'}
                  onClick={(L) => L.preventDefault()}
                  className={
                    'flex items-center justify-between text-[10px] py-1 px-2.5 rounded-lg bg-pink-50/50 dark:bg-slate-800/50 border border-pink-100/80'
                  }
                >
                  <span className={'flex items-center gap-2'}>
                    <time className={'font-mono text-[9px] text-rose-500 font-bold'}>{M.date}</time>
                    <strong>{M.name}</strong>
                  </span>
                  <small
                    className={
                      'text-[9px] font-mono text-slate-400 bg-white dark:bg-slate-900 px-1.5 py-0.5 rounded-full border border-slate-200'
                    }
                  >
                    {M.count}
                    {' 篇记录'}
                  </small>
                </a>
              ))}
            </div>
          </section>
        </aside>
      </div>
    </section>
  ) : route.page === 'articles' && !taxonomyKind ? (
    <section className={'writing-center-page space-y-8 animate-fade-in'}>
      <header
        className={
          'relative overflow-hidden bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-[28px_16px_24px_18px] border-2 border-slate-800 dark:border-pink-300/80 shadow-[6px_6px_0px_#f472b6] dark:shadow-[6px_6px_0px_#9d174d]'
        }
      >
        <Tape className={'-top-3 left-10 w-24 h-6 bg-pink-300/90 dark:bg-pink-600/80'} />
        <Tape className={'-top-3 right-12 w-20 h-5 bg-amber-200/90 dark:bg-amber-400/80'} />
        <div className={'flex flex-col md:flex-row md:items-center justify-between gap-6'}>
          <div className={'space-y-2'}>
            <div
              className={
                'inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-100 dark:bg-slate-800 border border-slate-800 font-extrabold text-xs text-rose-600 dark:text-pink-300 shadow-[1.5px_1.5px_0px_#000]'
              }
            >
              <BookOpenIcon className={'w-3.5 h-3.5 text-rose-500'} />
              <span>{'文章中心 · ARTICLES'}</span>
              <span
                className={
                  'font-mono text-[10px] bg-white dark:bg-slate-900 px-1.5 rounded-full border border-slate-800'
                }
              >
                {postPaging?.total ?? currentPosts.length}
                {' 篇'}
              </span>
            </div>
            <h1
              className={
                'text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-pink-100 font-serif flex items-center gap-2'
              }
            >
              <span>{articlesConfig?.title?.trim() || '全部写作'}</span>
              <DynamicElement className={'w-6 h-6 text-pink-400 animate-spin-slow'} />
            </h1>
            <p className={'text-xs sm:text-sm text-slate-600 dark:text-slate-300 font-sans italic'}>
              {articlesConfig?.description?.trim() ||
                '“有些话写给当时，有些话要很多年以后才读得懂。”'}
            </p>
          </div>
          <div
            className={
              'flex items-center gap-3 bg-amber-50 dark:bg-slate-800 p-3 rounded-2xl border-2 border-slate-800 shadow-[3px_3px_0px_#f59e0b]'
            }
          >
            <span className={'text-center px-2 border-r border-slate-300 dark:border-slate-700'}>
              <b className={'block text-lg font-black text-rose-600 dark:text-pink-300 font-mono'}>
                {postPaging?.total ?? currentPosts.length}
              </b>
              <small className={'text-[10px] text-slate-500 font-bold'}>{'文章'}</small>
            </span>
            <span className={'text-center px-2 border-r border-slate-300 dark:border-slate-700'}>
              <b className={'block text-lg font-black text-rose-600 dark:text-pink-300 font-mono'}>
                {isHalo ? (siteStats?.category ?? categories.length) : 4}
              </b>
              <small className={'text-[10px] text-slate-500 font-bold'}>{'分类'}</small>
            </span>
            <span className={'text-center px-2'}>
              <b className={'block text-lg font-black text-rose-600 dark:text-pink-300 font-mono'}>
                {isHalo ? (siteStats?.tag ?? tags.length) : pageTags.length}
              </b>
              <small className={'text-[10px] text-slate-500 font-bold'}>{'标签'}</small>
            </span>
          </div>
        </div>
      </header>
      <div className={'latest-layout'}>
        <div className={'space-y-6'}>
          <div className={'writing-card-grid grid grid-cols-1 items-stretch gap-5 xl:grid-cols-2'}>
            {currentPosts.map((M, L) => {
              const ee = new Date(M.publishedAt || M.date);
              const re = Number.isNaN(ee.getTime()) ? '' : `${ee.getMonth() + 1}月`;
              const pe = Number.isNaN(ee.getTime())
                ? M.date
                : String(ee.getDate()).padStart(2, '0');
              return (
                <article
                  key={M.id}
                  onClick={() => openPost(M)}
                  className={
                    'writing-article-card group relative h-[410px] overflow-visible bg-white p-4 shadow-[5px_5px_0px_#f472b6] transition-all duration-300 hover:-translate-y-1 hover:shadow-[8px_8px_0px_#fb7185] dark:bg-slate-900 dark:shadow-[5px_5px_0px_#9d174d] sm:h-[232px] sm:p-4 rounded-[24px_14px_22px_16px] border-2 border-slate-800 dark:border-pink-300/80 cursor-pointer'
                  }
                >
                  <span
                    className={
                      'pointer-events-none absolute bottom-1 right-4 select-none font-mono text-6xl font-black text-slate-200/50 transition-colors duration-300 group-hover:text-pink-400/55 dark:text-slate-800/60 dark:group-hover:text-pink-500/35 sm:text-7xl'
                    }
                  >
                    {String(L + 1).padStart(2, '0')}
                  </span>
                  <span
                    className={
                      'absolute -top-3 left-6 z-20 pointer-events-none -rotate-12 group-hover:rotate-0 transition-transform'
                    }
                  >
                    <Oa className={'w-5 h-8 text-rose-400'} />
                  </span>
                  <div
                    className={
                      'relative z-10 flex h-full flex-col items-stretch gap-3.5 sm:flex-row'
                    }
                  >
                    <div
                      className={
                        'group/img relative h-44 min-h-[150px] w-full shrink-0 rounded-2xl border-2 border-dashed border-pink-200 bg-pink-50/80 p-1.5 dark:border-pink-900/60 dark:bg-slate-800/80 sm:h-auto sm:w-[40%]'
                      }
                    >
                      <Tape
                        className={'-top-2 left-2 w-12 h-4 bg-amber-200/90 dark:bg-amber-400/80'}
                      />
                      <div
                        className={
                          'relative w-full h-full overflow-hidden rounded-xl bg-slate-200 dark:bg-slate-700'
                        }
                      >
                        {M.cover ? (
                          <SerenityGalleryThumbnail
                            src={M.cover}
                            alt={M.title}
                            loading={'eager'}
                            decoding={'async'}
                            className={
                              'h-full w-full object-cover transition-transform duration-700 ease-out group-hover/img:scale-110'
                            }
                          />
                        ) : (
                          <span
                            className={
                              'w-full h-full flex items-center justify-center text-xs text-slate-400'
                            }
                          >
                            {'暂无封面'}
                          </span>
                        )}
                        <span
                          className={
                            'absolute top-2 left-2 px-2.5 py-1 bg-slate-900/85 text-white font-mono text-[11px] font-black rounded-lg border border-pink-300/60 shadow-md text-center'
                          }
                        >
                          <small className={'block text-[10px] text-pink-300'}>{re}</small>
                          <b className={'block text-sm leading-none'}>{pe}</b>
                        </span>
                      </div>
                    </div>
                    <div className={'flex flex-col justify-between flex-1 min-w-0 space-y-1.5'}>
                      <div className={'flex items-center gap-1.5 flex-wrap'}>
                        <span
                          className={
                            'px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-rose-500 text-white border border-slate-900 shadow-[1.5px_1.5px_0px_#000]'
                          }
                        >
                          {M.category}
                        </span>
                        {M.tags.slice(0, 2).map((ne) => (
                          <span
                            key={ne}
                            className={
                              'text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-900 dark:bg-amber-950 dark:text-amber-200 border border-amber-300/80 shadow-[1px_1px_0px_#f59e0b]'
                            }
                          >
                            {'#'}
                            {ne}
                          </span>
                        ))}
                      </div>
                      <h2
                        className={
                          'font-serif font-extrabold leading-snug text-slate-900 transition-colors group-hover:text-rose-500 dark:text-pink-100'
                        }
                        style={{
                          fontSize:
                            M.title.length > 48
                              ? '12px'
                              : M.title.length > 30
                                ? '14px'
                                : M.title.length > 20
                                  ? '16px'
                                  : '18px',
                        }}
                      >
                        {M.title}
                      </h2>
                      <p
                        className={
                          'line-clamp-2 rounded-r-md border-l-2 border-rose-400 bg-pink-50/40 py-1 pl-2 text-[13px] italic leading-relaxed text-slate-600 dark:border-rose-500 dark:bg-slate-800/40 dark:text-slate-300 sm:text-sm'
                        }
                      >
                        {'“'}
                        {M.excerpt}
                        {'”'}
                      </p>
                      <div
                        className={
                          'flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 pt-1.5 border-t-2 border-dashed border-pink-100 dark:border-pink-900/40'
                        }
                      >
                        <span className={'flex items-center gap-3 font-mono font-bold text-[11px]'}>
                          <span className={'flex items-center gap-1'}>
                            <Clock3Icon className={'w-3 h-3 text-rose-400'} />
                            {M.readTime}
                          </span>
                          <span className={'flex items-center gap-1'}>
                            <EyeIcon className={'w-3 h-3 text-rose-400'} />
                            {M.views}
                          </span>
                          <span className={'flex items-center gap-1'}>
                            <MessageCircleIcon className={'w-3 h-3 text-rose-400'} />
                            {M.comments}
                          </span>
                        </span>
                        <span
                          className={
                            'flex items-center gap-1 text-rose-500 font-extrabold text-xs group-hover:translate-x-1 transition-transform'
                          }
                        >
                          {'阅读全文'}
                          <ArrowUpRightIcon className={'w-4 h-4'} />
                        </span>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
            {currentPosts.length ? null : (
              <EmptyState className={'is-large panel'} label={'暂无文章数据'} />
            )}
          </div>
          <PostPagination />
        </div>
        <aside
          className={'space-y-6 archive-side-flow archive-layout-side'}
          ref={matchArchiveColumns}
        >
          {sidebarOrder.includes('weather') ? (
            <WeatherCard className={'archive-configured-weather'} />
          ) : null}
          <section
            className={
              'relative overflow-hidden bg-white dark:bg-slate-900 p-5 rounded-[22px_14px_20px_16px] border-2 border-slate-800 dark:border-pink-300/80 shadow-[4px_4px_0px_#f472b6]'
            }
            aria-label={'最新评论'}
          >
            <header
              className={'flex items-center gap-2 pb-3 border-b-2 border-dashed border-pink-100'}
            >
              <MessageSquareIcon className={'w-4 h-4 text-rose-500'} />
              <h3 className={'font-extrabold text-sm font-serif'}>{'最新评论'}</h3>
            </header>
            <div className={'space-y-3.5 pt-3'}>
              {comments.map((M) => (
                <a
                  key={'id' in M ? M.id : `${M.author}-${M.time}`}
                  href={'permalink' in M ? (M.permalink ?? '#') : '#'}
                  className={
                    'block p-2.5 rounded-xl bg-pink-50/60 dark:bg-slate-800/60 border border-pink-100 hover:border-rose-400 transition-colors'
                  }
                  onClick={(L) => {
                    (!('permalink' in M) || !M.permalink) && L.preventDefault();
                  }}
                >
                  <span className={'flex items-center justify-between gap-2'}>
                    <span className={'flex min-w-0 items-center gap-2'}>
                      <CommentAvatar author={M.author} avatar={'avatar' in M ? M.avatar : void 0} />
                      <strong className={'text-xs truncate'}>{M.author}</strong>
                    </span>
                    <time className={'text-[10px] font-mono text-slate-400'}>
                      {'time' in M ? M.time : M.date}
                    </time>
                  </span>
                  <p
                    className={
                      'text-xs text-slate-600 dark:text-slate-300 mt-1.5 line-clamp-2 pl-2 border-l-2 border-rose-300'
                    }
                  >
                    {M.content}
                  </p>
                </a>
              ))}
              {comments.length ? null : <EmptyState label={'暂无评论数据'} />}
            </div>
          </section>
          <section
            className={
              'solar-term-widget relative overflow-hidden bg-white dark:bg-slate-900 p-5 rounded-[22px_14px_20px_16px] border-2 border-slate-800 dark:border-pink-300/80 shadow-[4px_4px_0px_#f472b6]'
            }
            aria-label={'节气时间线'}
          >
            <header className={'flex items-center pb-3 border-b-2 border-dashed border-pink-100'}>
              <span className={'flex items-center gap-2'}>
                <SunIcon className={'w-3.5 h-3.5 text-amber-500'} />
                <h3 className={'font-extrabold text-xs font-serif'}>{'节气时间线'}</h3>
              </span>
            </header>
            <div className={'custom-scrollbar h-[242px] space-y-2 overflow-y-auto pr-1 pt-3'}>
              {solarTerms.map((M) => (
                <a
                  key={M.name}
                  href={'#'}
                  onClick={(L) => L.preventDefault()}
                  className={
                    'flex items-center justify-between text-[10px] py-1 px-2.5 rounded-lg bg-pink-50/50 dark:bg-slate-800/50 border border-pink-100/80'
                  }
                >
                  <span className={'flex items-center gap-2'}>
                    <time className={'font-mono text-[9px] text-rose-500 font-bold'}>{M.date}</time>
                    <strong>{M.name}</strong>
                  </span>
                  <small
                    className={
                      'text-[9px] font-mono text-slate-400 bg-white dark:bg-slate-900 px-1.5 py-0.5 rounded-full border border-slate-200'
                    }
                  >
                    {M.count}
                    {' 篇记录'}
                  </small>
                </a>
              ))}
            </div>
          </section>
        </aside>
      </div>
    </section>
  ) : (
    <React.Fragment>
      <section
        className={`articles-index-page is-${route.page}${taxonomyKind ? ` is-${taxonomyKind}-detail` : ''}`}
      >
        {taxonomyKind ? (
          <section className={`taxonomy-detail-hero taxonomy-detail-${taxonomyKind} panel`}>
            <div className={'taxonomy-detail-copy'}>
              <span className={'taxonomy-detail-eyebrow'}>
                <ThemeIcon
                  spec={taxonomyIcon}
                  fallback={taxonomyKind === 'category' ? FolderOpenIcon : HashIcon}
                  size={13}
                />
                <b>{taxonomyKind === 'category' ? '分类专题' : '标签切片'}</b>
                <i />
                {taxonomySlug}
              </span>
              <h1>
                {taxonomyKind === 'tag' && <em>{'#'}</em>}
                {pageHeading}
              </h1>
              <p>
                {description ||
                  (taxonomyKind === 'category'
                    ? '沿着同一个主题继续阅读，留下思考逐渐成形的路径。'
                    : '被同一个关键词连接起来的文章，来自不同时间，也指向相近的兴趣。')}
              </p>
              <footer>
                <span>
                  <strong>{totalPosts}</strong>
                  {' 篇文章'}
                </span>
                <span>{currentPosts[0]?.date || '持续更新'}</span>
              </footer>
            </div>
            {taxonomyKind === 'category' ? (
              <div
                className={`taxonomy-category-mark${pagePrimary?.spec?.cover ? ' has-cover' : ''}`}
              >
                {pagePrimary?.spec?.cover ? (
                  <img src={pagePrimary.spec.cover} alt={''} />
                ) : (
                  <React.Fragment>
                    <FolderOpenIcon size={30} />
                    <span>{String(totalPosts).padStart(2, '0')}</span>
                  </React.Fragment>
                )}
              </div>
            ) : (
              <div className={'taxonomy-tag-orbit'} aria-hidden={'true'}>
                <span>{'#'}</span>
                <i />
                <i />
                <i />
              </div>
            )}
          </section>
        ) : (
          <_DynamicElement page={pageKind} icon={<HeadingIcon size={19} />} title={pageHeading} />
        )}
        {route.page === 'articles' && !taxonomyKind && (
          <section className={'articles-overview panel'}>
            <div>
              <strong>{articlesConfig?.title?.trim() || '全部写作'}</strong>
              <p>
                {articlesConfig?.description?.trim() ||
                  '有些话写给当时，有些话要很多年后才读得懂。'}
              </p>
            </div>
            <div className={'articles-overview-stats'}>
              <span>
                <b>{postPaging?.total ?? currentPosts.length}</b>
                {'文章'}
              </span>
              <span>
                <b>{isHalo ? (siteStats?.category ?? categories.length) : 4}</b>
                {'分类'}
              </span>
              <span>
                <b>{isHalo ? tags.length : 13}</b>
                {'标签'}
              </span>
            </div>
          </section>
        )}
        <div className={'archive-page-layout'}>
          <div className={'archive-page-main'}>
            <div
              className={`archive-article-list${taxonomyKind ? ` taxonomy-${taxonomyKind}-list` : ''}`}
            >
              {currentPosts.map((M, L) => (
                <article key={M.title} className={'archive-article-row'}>
                  <button
                    className={`archive-cover${M.cover ? '' : ' is-empty'}`}
                    type={'button'}
                    onClick={() => openPost(M)}
                  >
                    {M.cover ? (
                      <SerenityGalleryThumbnail
                        src={M.cover}
                        alt={''}
                        loading={'eager'}
                        decoding={'async'}
                      />
                    ) : (
                      <span>{'暂无封面'}</span>
                    )}
                  </button>
                  <div className={'archive-date'}>
                    <strong>{M.date.slice(0, 3)}</strong>
                    <span>{M.date.slice(3)}</span>
                  </div>
                  <div className={'archive-copy'}>
                    <div className={'terms'}>
                      <span className={'archive-type'}>{M.category}</span>
                      {M.tags.map((ee) => (
                        <a key={ee} href={'#'}>
                          {ee}
                        </a>
                      ))}
                    </div>
                    <h2>
                      <a
                        href={'#post'}
                        onClick={(ee) => {
                          ee.preventDefault();
                          openPost(M);
                        }}
                      >
                        {M.title}
                      </a>
                    </h2>
                    <p>{M.excerpt}</p>
                  </div>
                  <div className={'archive-row-meta'}>
                    <span>
                      <Clock3Icon size={10} />
                      {M.readTime}
                    </span>
                    <span>
                      <EyeIcon size={10} />
                      {M.views}
                    </span>
                    <button
                      type={'button'}
                      onClick={() => openPost(M)}
                      aria-label={`阅读：${M.title}`}
                    >
                      <ArrowUpRightIcon size={13} />
                    </button>
                  </div>
                  <span className={'archive-sequence'}>
                    {String(
                      ((postPaging?.page ?? 1) - 1) * (postPaging?.size ?? currentPosts.length) +
                        L +
                        1,
                    ).padStart(2, '0')}
                  </span>
                </article>
              ))}
              {currentPosts.length ? null : (
                <EmptyState className={'is-large panel'} label={'暂无文章数据'} />
              )}
            </div>
            <PostPagination />
          </div>
          <div
            className={'archive-side archive-side-flow'}
            ref={matchArchiveColumns}
            role={'complementary'}
            aria-label={'\u6587\u7ae0\u4fa7\u680f'}
          >
            {sidebarOrder.includes('weather') && (
              <div
                style={{
                  order: sidebarOrder.indexOf('weather'),
                }}
              >
                <WeatherCard />
              </div>
            )}
            {sidebarOrder.includes('comments') && (
              <section
                className={'archive-comments panel'}
                style={{
                  order: sidebarOrder.indexOf('comments'),
                }}
                aria-label={'最新评论'}
              >
                <div className={'archive-comments-heading'}>
                  <span>
                    <MessageCircleIcon size={11} />
                    {'最新评论'}
                  </span>
                </div>
                <div className={'archive-comments-list'}>
                  {comments.map((M) => (
                    <a
                      key={'id' in M ? M.id : `${M.author}-${M.time}`}
                      href={'permalink' in M ? (M.permalink ?? '#') : '#'}
                      onClick={(L) => {
                        (!('permalink' in M) || !M.permalink) && L.preventDefault();
                      }}
                    >
                      <CommentAvatar author={M.author} avatar={'avatar' in M ? M.avatar : void 0} />
                      <span className={'comment-copy'}>
                        <strong>{M.author}</strong>
                        <span>{M.content}</span>
                      </span>
                      <time>{'time' in M ? M.time : M.date}</time>
                    </a>
                  ))}
                  {comments.length ? null : <EmptyState label={'暂无评论数据'} />}
                </div>
              </section>
            )}
            {sidebarOrder.includes('timeline') && (
              <aside
                className={'archive-timeline panel'}
                style={{
                  order: sidebarOrder.indexOf('timeline'),
                }}
                aria-label={'节气文章统计'}
              >
                <div className={'timeline-heading'}>
                  <span className={'timeline-heading-icon'}>
                    <Clock3Icon size={11} />
                    {'节气时间线'}
                  </span>
                </div>
                <div
                  className={'timeline-track'}
                  role={'region'}
                  aria-label={'\u5168\u5e7424\u8282\u6c14'}
                >
                  {solarTerms.map((M) => (
                    <a
                      key={M.name}
                      className={M.count > 0 ? 'has-records' : ''}
                      href={'#'}
                      onClick={(L) => L.preventDefault()}
                    >
                      <time>{M.date}</time>
                      <i className={'timeline-paw-node is-compact'} aria-hidden={'true'}>
                        <Jt className={'timeline-paw-icon'} />
                      </i>
                      <div>
                        <strong>{M.name}</strong>
                        <span>
                          {M.count}
                          {' 篇记录'}
                        </span>
                      </div>
                    </a>
                  ))}
                </div>
                <div className={'timeline-footer'}>
                  <span>{'全年 24 节气'}</span>
                  <b>{'随文统计'}</b>
                </div>
              </aside>
            )}
          </div>
        </div>
      </section>
    </React.Fragment>
  );
}
function ArchivePage(n) {
  return <ArticlesPage {...n} />;
}
const av = '/apis/anonymous.astrahub.halo.run/v1alpha1/star-gallery/-/snapshot';
const sv = '/apis/anonymous.astrahub.halo.run/v1alpha1/astrahub/ws/star-gallery';
const lv = '/apis/api.schedule.calendar.sunny.dev/v1alpha1';
async function hd(n, r) {
  const u = await fetch(`${lv}${n}`, {
    signal: r,
    credentials: 'same-origin',
    headers: {
      Accept: 'application/json',
    },
  });
  const c = u.headers.get('content-type') ?? '';
  if (!u.ok || !c.includes('application/json'))
    throw new Error(`Schedule calendar unavailable (${u.status})`);
  return u.json();
}
async function nv(n, r) {
  const u = n ? `?start=${encodeURIComponent(n)}` : '';
  try {
    const [c, d, f] = await Promise.all([
      hd(`/weeks${u}`, r),
      hd('/summary', r),
      hd('/upcoming?limit=12', r),
    ]);
    return {
      available: !0,
      week: {
        ...c,
        days: gl(c.days),
      },
      summary: d,
      upcoming: gl(f),
    };
  } catch (c) {
    if (c instanceof DOMException && c.name === 'AbortError') throw c;
    return {
      available: !1,
      upcoming: [],
    };
  }
}
const gl = (n) => (Array.isArray(n) ? n : []);
function x1(n) {
  return {
    available: !!n.available,
    generatedAt: String(n.generatedAt ?? ''),
    profile: {
      siteName: String(n.profile?.siteName ?? ''),
      avatarUrl: String(n.profile?.avatarUrl ?? ''),
      siteUrl: String(n.profile?.siteUrl ?? ''),
      bio: String(n.profile?.bio ?? ''),
      constellation: String(n.profile?.constellation ?? ''),
      nodeSlug: String(n.profile?.nodeSlug ?? ''),
      orbitUrl: String(n.profile?.orbitUrl ?? ''),
      routeCoordinate: String(n.profile?.routeCoordinate ?? ''),
      planetSlot: String(n.profile?.planetSlot ?? 'Slot: -'),
      rssStatus: String(n.profile?.rssStatus ?? 'pending'),
      onlineStatus: String(n.profile?.onlineStatus ?? 'offline'),
      lastSyncTime: String(n.profile?.lastSyncTime ?? ''),
      publicKeyMasked: String(n.profile?.publicKeyMasked ?? '-'),
      relationCount: Number(n.profile?.relationCount ?? 0),
    },
    sectors: gl(n.sectors),
    posts: gl(n.posts),
    relationCount: Number(n.relationCount ?? n.profile?.relationCount ?? 0),
  };
}
async function rv(n) {
  const r = await fetch(av, {
    signal: n,
    headers: {
      Accept: 'application/json',
    },
    credentials: 'same-origin',
  });
  const u = r.headers.get('content-type') ?? '';
  if (!r.ok || !u.includes('application/json'))
    throw new Error(`AstraHub star gallery unavailable (${r.status})`);
  return x1(await r.json());
}
const iv = '/apis/anonymous.astrahub.halo.run/v1alpha1/star-gallery/sectors/';
async function Vm(n, r = 1, u = 12, c) {
  const d = new URL(n, window.location.origin);
  if (d.origin !== window.location.origin || !d.pathname.startsWith(iv))
    throw new Error('Invalid AstraHub planets endpoint');
  d.searchParams.set('page', String(Math.max(1, r)));
  d.searchParams.set('pageSize', String(Math.min(48, Math.max(1, u))));
  const f = await fetch(`${d.pathname}${d.search}`, {
    signal: c,
    headers: {
      Accept: 'application/json',
    },
    credentials: 'same-origin',
  });
  const x = f.headers.get('content-type') ?? '';
  if (!f.ok || !x.includes('application/json'))
    throw new Error(`AstraHub planets unavailable (${f.status})`);
  const g = await f.json();
  return {
    items: gl(g.items).map((b, h) => ({
      id: String(b.id || `astra-planet-${h}`),
      name: String(b.name || '未命名星球'),
      url: String(b.url ?? ''),
      avatar: String(b.avatar ?? ''),
      description: String(b.description ?? ''),
    })),
    page: Number(g.page ?? r),
    pageSize: Number(g.pageSize ?? u),
    total: Number(g.total ?? g.items?.length ?? 0),
    hasMore: !!g.hasMore,
  };
}
const ov = '/apis/api.plugin.halo.run/v1alpha1/astrahub/news';
const cv = (n, r) => ({
  id: String(n.id || n.url || `astra-news-${r}`),
  sourceId: String(n.sourceId ?? ''),
  title: String(n.title || '无标题资讯'),
  summary: String(n.summary ?? ''),
  url: String(n.url ?? ''),
  publishedAt: String(n.publishedAt ?? ''),
  blogTitle: String(n.blogTitle || n.nodeName || '未知星球'),
  blogUrl: String(n.blogUrl ?? ''),
  blogLogo: String(n.blogLogo ?? ''),
  nodeName: String(n.nodeName ?? ''),
  tags: gl(n.tags).map(String).filter(Boolean),
  mentionCount: Number(n.mentionCount ?? 0),
  sourceSiteCount: Number(n.sourceSiteCount ?? 0),
});
function uv(n) {
  return {
    generatedAt: String(n.generatedAt ?? ''),
    refreshedAt: String(n.refreshedAt ?? ''),
    indexedBlogs: Number(n.indexedBlogs ?? 0),
    indexedFeeds: Number(n.indexedFeeds ?? 0),
    indexedItems: Number(n.indexedItems ?? n.total ?? 0),
    total: Number(n.total ?? n.items?.length ?? 0),
    cursor: String(n.cursor ?? ''),
    nextCursor: String(n.nextCursor ?? ''),
    hasMore: !!n.hasMore,
    refreshing: !!n.refreshing,
    items: gl(n.items).map(cv),
    page: Number(n.page ?? 1),
    size: Number(n.size ?? n.items?.length ?? 0),
  };
}
async function $m({
  onlyMyGalaxy = !1,
  cursor: cursor,
  pageSize = 30,
  query: query,
  signal: signal,
} = {}) {
  const f = new URLSearchParams();
  f.set('pageSize', String(pageSize));
  onlyMyGalaxy && f.set('onlyMyGalaxy', 'true');
  cursor && f.set('cursor', cursor);
  const x = query?.trim();
  x && f.set('q', x);
  const b = await fetch(`${ov}/${x ? 'search' : 'browse'}?${f}`, {
    signal: signal,
    headers: {
      Accept: 'application/json',
    },
    credentials: 'same-origin',
  });
  const h = b.headers.get('content-type') ?? '';
  if (!b.ok || !h.includes('application/json'))
    throw new Error(`AstraHub news unavailable (${b.status})`);
  return uv(await b.json());
}
function Ii(n = '') {
  const r = new Date(`${n}T00:00:00`);
  return Number.isNaN(r.getTime())
    ? n
    : `${String(r.getMonth() + 1).padStart(2, '0')} · ${String(r.getDate()).padStart(2, '0')}`;
}
function Yd(n = '') {
  return n.match(/T(\d{2}:\d{2})/)?.[1] || n.slice(0, 5);
}
function dv(n = '') {
  return n.match(/^(\d{4}-\d{2}-\d{2})/)?.[1] || '';
}
function _DynamicElement2({ item: item }) {
  return (
    <article
      className={
        'relative overflow-hidden rounded-xl border-2 border-slate-800 bg-white p-2 shadow-[1.5px_1.5px_0px_#000] dark:bg-slate-900'
      }
      style={{
        borderLeftColor: item.color || '#f472b6',
      }}
    >
      <strong
        className={'block text-xs font-extrabold leading-snug text-slate-800 dark:text-pink-100'}
      >
        {item.title}
      </strong>
      <span
        className={
          'mt-1 flex items-center justify-between gap-1 text-[9px] font-bold text-slate-400'
        }
      >
        <time>
          {Yd(item.start)}
          {'–'}
          {Yd(item.end)}
        </time>
        {item.metaLines?.[0] ? (
          <small
            className={
              'truncate rounded bg-pink-100 px-1 text-pink-700 dark:bg-slate-800 dark:text-pink-300'
            }
          >
            {item.metaLines[0]}
          </small>
        ) : null}
      </span>
    </article>
  );
}
function SchedulePage({ runtime: runtime }) {
  const u = themeConfig?.topicsPage;
  const [c, d] = React.useState();
  const [f, x] = React.useState({
    available: !0,
    upcoming: [],
  });
  const [g, b] = React.useState(!0);
  const [h, N] = React.useState(!1);
  const [v, _] = React.useState(() => new Date(new Date().getFullYear(), new Date().getMonth(), 1));
  React.useEffect(() => {
    const S = new AbortController();
    b(!0);
    nv(c, S.signal)
      .then((T) => {
        x(T);
        b(!1);
      })
      .catch(() => b(!1));
    return () => S.abort();
  }, [c]);
  const O = f.week?.days ?? [];
  const B = React.useMemo(() => O.reduce((S, T) => S + T.occupied.length, 0), [O]);
  const k = f.summary ?? f.week?.summary;
  const R = new Date().toISOString().slice(0, 10);
  const C = React.useMemo(() => {
    const S = new Map();
    O.forEach((T) =>
      S.set(
        T.date,
        T.occupied.map((P) => P.title),
      ),
    );
    f.upcoming.forEach((T) => {
      const P = dv(T.date || T.startTime);
      P && S.set(P, [...(S.get(P) ?? []), T.title]);
    });
    return S;
  }, [f.upcoming, O]);
  const A = React.useMemo(() => {
    const S = v.getFullYear();
    const T = v.getMonth();
    const Q = (new Date(S, T, 1).getDay() + 6) % 7;
    const M = new Date(S, T + 1, 0).getDate();
    return [
      ...Array.from(
        {
          length: Q,
        },
        () => null,
      ),
      ...Array.from(
        {
          length: M,
        },
        (L, ee) => new Date(S, T, ee + 1),
      ),
    ];
  }, [v]);
  const j = () => window.location.assign('/schedule-calendar');
  return (
    <section className={'writing-center-page schedule-space-page space-y-8 animate-fade-in'}>
      <header
        className={
          'relative overflow-hidden rounded-[28px_16px_24px_18px] border-2 border-slate-800 bg-white p-6 shadow-[6px_6px_0px_#f472b6] dark:border-pink-300/80 dark:bg-slate-900 dark:shadow-[6px_6px_0px_#9d174d] sm:p-8'
        }
      >
        <Tape className={'-top-3 left-10 h-6 w-24 bg-pink-300/90 dark:bg-pink-600/80'} />
        <Tape className={'-top-3 right-12 h-5 w-20 bg-amber-200/90 dark:bg-amber-400/80'} />
        <div className={'flex flex-col justify-between gap-6 md:flex-row md:items-center'}>
          <div className={'space-y-2'}>
            <div
              className={
                'inline-flex items-center gap-2 rounded-full border border-slate-800 bg-rose-100 px-3 py-1 text-xs font-extrabold text-rose-600 shadow-[1.5px_1.5px_0px_#000] dark:bg-slate-800 dark:text-pink-300'
              }
            >
              <BookmarkIcon className={'h-3.5 w-3.5 text-indigo-500'} />
              <span>{'日程 · SCHEDULE'}</span>
              <span
                className={
                  'rounded-full border border-slate-800 bg-white px-1.5 font-mono text-[10px] dark:bg-slate-900'
                }
              >
                {String(B).padStart(2, '0')}
                {' 项'}
              </span>
            </div>
            <h1
              className={
                'flex items-center gap-2 font-serif text-2xl font-extrabold text-slate-900 dark:text-pink-100 sm:text-3xl'
              }
            >
              <span>{u?.title?.trim() || '日程'}</span>
              <DynamicElement className={'h-6 w-6 animate-spin-slow text-pink-400'} />
            </h1>
            <p className={'text-xs italic text-slate-600 dark:text-slate-300 sm:text-sm'}>
              {u?.description?.trim() || '把念念不忘的问题放在一起，等时间慢慢给出回答。'}
            </p>
          </div>
          <button
            type={'button'}
            onClick={() => N(!0)}
            className={
              'flex items-center gap-2 rounded-2xl border-2 border-slate-800 bg-white px-4 py-2 text-xs font-extrabold text-slate-800 shadow-[3px_3px_0px_#000] transition-transform hover:-translate-y-0.5 dark:border-pink-300/80 dark:bg-slate-800 dark:text-pink-100 dark:shadow-[3px_3px_0px_#f472b6]'
            }
          >
            <CalendarDaysIcon className={'h-4 w-4 text-rose-500'} />
            <span>{'完整日历'}</span>
          </button>
        </div>
      </header>
      {!f.available && !g ? (
        <section
          className={
            'grid min-h-[380px] place-items-center rounded-3xl border-2 border-slate-800 bg-white shadow-[5px_5px_0px_#f472b6] dark:bg-slate-900'
          }
        >
          <EmptyState
            className={'is-large'}
            label={'日程日历暂不可用'}
            hint={'安装并启用日程日历插件后，这里会读取真实事项'}
          />
        </section>
      ) : (
        <React.Fragment>
          <section
            className={
              'flex flex-col items-stretch justify-between gap-4 rounded-[24px_16px_22px_18px] border-2 border-slate-800 bg-white/95 p-4 shadow-[4px_4px_0px_#f472b6] dark:border-pink-300/80 dark:bg-slate-900/95 dark:shadow-[4px_4px_0px_#9d174d] md:flex-row md:items-center sm:p-5'
            }
          >
            <div
              className={
                'flex flex-1 items-center gap-3.5 rounded-2xl border-2 border-slate-800 bg-slate-50/90 px-4 py-3 shadow-[2px_2px_0px_#000] dark:bg-slate-800/80'
              }
            >
              <span
                className={
                  'rounded-xl border border-indigo-300 bg-indigo-100 p-2.5 text-indigo-500 dark:bg-indigo-950'
                }
              >
                <Clock3Icon className={'h-4 w-4'} />
              </span>
              <span>
                <small className={'block text-[11px] font-bold text-slate-400'}>{'此刻'}</small>
                <strong
                  className={'text-xs font-extrabold text-slate-800 dark:text-pink-100 sm:text-sm'}
                >
                  {k?.current?.text || (g ? '正在读取日程' : '当前空闲')}
                </strong>
              </span>
            </div>
            <div
              className={
                'flex flex-[1.6] items-center gap-3.5 rounded-2xl border-2 border-slate-800 bg-slate-50/90 px-4 py-3 shadow-[2px_2px_0px_#000] dark:bg-slate-800/80'
              }
            >
              <span
                className={
                  'rounded-xl border border-pink-300 bg-pink-100 p-2.5 text-pink-500 dark:bg-pink-950'
                }
              >
                <CalendarDaysIcon className={'h-4 w-4'} />
              </span>
              <span className={'min-w-0'}>
                <small className={'block text-[11px] font-bold text-slate-400'}>{'下一项'}</small>
                <strong
                  className={
                    'block truncate text-xs font-extrabold text-slate-800 dark:text-pink-100 sm:text-sm'
                  }
                >
                  {k?.next?.title || '尚未安排'}{' '}
                  <i className={'font-normal text-slate-400'}>
                    {'· '}
                    {k?.next?.text || '未来的时间依然留白'}
                  </i>
                </strong>
              </span>
            </div>
            <div
              className={
                'flex shrink-0 items-center justify-end gap-2.5 rounded-2xl border-2 border-slate-800 bg-slate-50/90 px-5 py-3 shadow-[2px_2px_0px_#000] dark:bg-slate-800/80'
              }
            >
              <strong
                className={
                  'font-mono text-2xl font-black text-slate-900 dark:text-pink-200 sm:text-3xl'
                }
              >
                {String(B).padStart(2, '0')}
              </strong>
              <span className={'text-xs font-extrabold text-slate-600 dark:text-slate-400'}>
                {'本周事项'}
              </span>
            </div>
          </section>
          <div className={'grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12'}>
            <section
              className={
                'flex h-full flex-col gap-4 rounded-[24px_16px_22px_18px] border-2 border-slate-800 bg-white/95 p-4 shadow-[5px_5px_0px_#f472b6] dark:border-pink-300/80 dark:bg-slate-900/95 dark:shadow-[5px_5px_0px_#9d174d] lg:col-span-9 sm:p-5'
              }
            >
              <header
                className={
                  'flex items-center justify-between border-b-2 border-dashed border-pink-200 pb-3 dark:border-pink-900/60'
                }
              >
                <strong
                  className={
                    'font-mono text-sm font-extrabold text-slate-900 dark:text-pink-100 sm:text-base'
                  }
                >
                  {'本周 '}
                  {Ii(f.week?.weekStart)}
                  {' — '}
                  {Ii(f.week?.weekEnd)}
                </strong>
                <nav className={'flex items-center gap-1.5'} aria-label={'切换周'}>
                  <button
                    className={
                      'rounded-xl border-2 border-slate-800 bg-slate-100 p-1.5 shadow-[1px_1px_0px_#000] disabled:opacity-30 dark:bg-slate-800'
                    }
                    type={'button'}
                    aria-label={'上一周'}
                    disabled={!f.week?.previousWeekStart}
                    onClick={() => d(f.week?.previousWeekStart)}
                  >
                    <ChevronLeftIcon className={'h-3.5 w-3.5'} />
                  </button>
                  <button
                    className={
                      'rounded-xl border-2 border-slate-800 bg-slate-100 p-1.5 shadow-[1px_1px_0px_#000] dark:bg-slate-800'
                    }
                    type={'button'}
                    aria-label={'回到本周'}
                    onClick={() => d(void 0)}
                  >
                    <RotateCcwIcon className={'h-3.5 w-3.5'} />
                  </button>
                  <button
                    className={
                      'rounded-xl border-2 border-slate-800 bg-slate-100 p-1.5 shadow-[1px_1px_0px_#000] disabled:opacity-30 dark:bg-slate-800'
                    }
                    type={'button'}
                    aria-label={'下一周'}
                    disabled={!f.week?.nextWeekStart}
                    onClick={() => d(f.week?.nextWeekStart)}
                  >
                    <ChevronRightIcon className={'h-3.5 w-3.5'} />
                  </button>
                </nav>
              </header>
              {g ? (
                <EmptyState label={'正在读取本周日程'} />
              ) : O.length ? (
                <div
                  className={
                    'grid grid-cols-1 gap-3 overflow-x-auto sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-7'
                  }
                >
                  {O.map((S) => (
                    <section
                      key={S.date}
                      className={`flex min-h-[260px] min-w-0 flex-col rounded-2xl border-2 p-2.5 ${S.date === R ? 'border-blue-500 bg-blue-50/80 shadow-[0_0_0_2px_rgba(59,130,246,.25)] dark:bg-slate-800/90' : 'border-slate-300 bg-slate-50/60 dark:border-slate-800 dark:bg-slate-800/40'}`}
                    >
                      <header
                        className={
                          'mb-2 flex items-center justify-between border-b-2 border-dashed border-slate-200 pb-2 dark:border-slate-700/80'
                        }
                      >
                        <strong
                          className={
                            S.date === R
                              ? 'text-xs font-black text-blue-600'
                              : 'text-xs font-black text-slate-800 dark:text-slate-300'
                          }
                        >
                          {S.dayLabel?.replace('星期', '周')}
                        </strong>
                        <time className={'font-mono text-[10px] font-bold text-slate-400'}>
                          {Ii(S.date)}
                        </time>
                      </header>
                      <div className={'flex-1 space-y-2'}>
                        {S.occupied.length ? (
                          S.occupied.map((T, P) => (
                            <_DynamicElement2 key={`${S.date}-${T.start}-${P}`} item={T} />
                          ))
                        ) : (
                          <small
                            className={
                              'grid h-full min-h-20 place-items-center text-xs font-bold tracking-wider text-slate-300 dark:text-slate-600'
                            }
                          >
                            {'留白'}
                          </small>
                        )}
                      </div>
                      <button
                        type={'button'}
                        onClick={j}
                        className={
                          'mt-2 flex w-full items-center justify-center gap-1 rounded-xl py-1 text-[11px] font-extrabold text-slate-400 transition-colors hover:bg-rose-50 hover:text-rose-600'
                        }
                      >
                        <PlusIcon className={'h-3 w-3'} />
                        {'添加'}
                      </button>
                    </section>
                  ))}
                </div>
              ) : (
                <EmptyState label={'本周暂无日程'} hint={'这一周还没有安排事项'} />
              )}
            </section>
            <aside
              className={
                'flex h-full flex-col gap-4 rounded-[24px_16px_22px_18px] border-2 border-slate-800 bg-white/95 p-4 shadow-[5px_5px_0px_#f472b6] dark:border-pink-300/80 dark:bg-slate-900/95 dark:shadow-[5px_5px_0px_#9d174d] lg:col-span-3 sm:p-5'
              }
            >
              <header
                className={
                  'flex items-center justify-between border-b-2 border-dashed border-pink-200 pb-3 dark:border-pink-900/60'
                }
              >
                <span
                  className={
                    'flex items-center gap-2 text-sm font-extrabold text-slate-900 dark:text-pink-100'
                  }
                >
                  <CalendarDaysIcon className={'h-4 w-4 text-indigo-500'} />
                  {'即将发生'}
                </span>
                <b
                  className={
                    'rounded-full border border-indigo-300 bg-indigo-100 px-2.5 py-0.5 font-mono text-xs text-indigo-600 dark:bg-indigo-950 dark:text-indigo-300'
                  }
                >
                  {f.upcoming.length}
                </b>
              </header>
              {f.upcoming.length ? (
                <div className={'flex flex-1 flex-col gap-2.5'}>
                  {f.upcoming.slice(0, 8).map((S, T) => (
                    <article
                      key={`${S.name}-${S.startTime}-${T}`}
                      className={
                        'rounded-2xl border-2 border-slate-800 bg-slate-50 p-3 shadow-[2px_2px_0px_#000] dark:bg-slate-800'
                      }
                    >
                      <time
                        className={
                          'flex items-center justify-between font-mono text-[10px] font-bold text-rose-500'
                        }
                      >
                        <span>{Ii(S.date)}</span>
                        <span>{Yd(S.startTime)}</span>
                      </time>
                      <strong
                        className={
                          'mt-1 block text-xs font-extrabold text-slate-800 dark:text-pink-100'
                        }
                      >
                        {S.title}
                      </strong>
                      {S.location ? (
                        <small
                          className={'mt-1 flex items-center gap-1 text-[10px] text-slate-400'}
                        >
                          <MapPinIcon className={'h-3 w-3'} />
                          {S.location}
                        </small>
                      ) : null}
                    </article>
                  ))}
                </div>
              ) : (
                <EmptyState label={'暂无即将发生的事项'} />
              )}
            </aside>
          </div>
        </React.Fragment>
      )}
      {h ? (
        <div className={'fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4'}>
          <section
            className={
              'relative w-full max-w-3xl space-y-5 rounded-[28px_16px_24px_18px] border-2 border-slate-800 bg-white p-6 shadow-[8px_8px_0px_#f472b6] dark:border-pink-300 dark:bg-slate-900 dark:shadow-[8px_8px_0px_#9d174d]'
            }
          >
            <Tape className={'-top-3 left-8 h-5 w-20 bg-pink-300/90 dark:bg-pink-600/80'} />
            <header
              className={
                'flex items-center justify-between border-b-2 border-dashed border-pink-200 pb-4 dark:border-pink-900/60'
              }
            >
              <div
                className={
                  'flex items-center gap-2 font-serif text-lg font-extrabold text-slate-900 dark:text-pink-100'
                }
              >
                <CalendarDaysIcon className={'h-5 w-5 text-rose-500'} />
                <span>
                  {v.getFullYear()}
                  {'年 '}
                  {v.getMonth() + 1}
                  {'月 · 日程全景图'}
                </span>
              </div>
              <div className={'flex items-center gap-2'}>
                <button
                  type={'button'}
                  aria-label={'上个月'}
                  onClick={() => _((S) => new Date(S.getFullYear(), S.getMonth() - 1, 1))}
                  className={
                    'rounded-xl border-2 border-slate-800 bg-slate-100 p-1.5 dark:bg-slate-800'
                  }
                >
                  <ChevronLeftIcon className={'h-4 w-4'} />
                </button>
                <button
                  type={'button'}
                  aria-label={'下个月'}
                  onClick={() => _((S) => new Date(S.getFullYear(), S.getMonth() + 1, 1))}
                  className={
                    'rounded-xl border-2 border-slate-800 bg-slate-100 p-1.5 dark:bg-slate-800'
                  }
                >
                  <ChevronRightIcon className={'h-4 w-4'} />
                </button>
                <button
                  type={'button'}
                  aria-label={'关闭完整日历'}
                  onClick={() => N(!1)}
                  className={
                    'rounded-xl border-2 border-slate-800 bg-slate-100 p-1.5 dark:bg-slate-800'
                  }
                >
                  <XIcon className={'h-4 w-4'} />
                </button>
              </div>
            </header>
            <div
              className={
                'grid grid-cols-7 gap-2 text-center font-mono text-xs font-extrabold text-slate-400'
              }
            >
              <span>{'一'}</span>
              <span>{'二'}</span>
              <span>{'三'}</span>
              <span>{'四'}</span>
              <span>{'五'}</span>
              <span>{'六'}</span>
              <span>{'日'}</span>
            </div>
            <div className={'grid grid-cols-7 gap-2'}>
              {A.map((S, T) => {
                if (!S)
                  return (
                    <span
                      key={`blank-${T}`}
                      className={'h-16 rounded-xl bg-slate-50/40 dark:bg-slate-800/20'}
                    />
                  );
                const P = S.toISOString().slice(0, 10);
                const Q = C.get(P) ?? [];
                const M = P === R;
                return (
                  <article
                    key={P}
                    className={`flex h-16 flex-col justify-between rounded-xl border-2 p-1.5 ${M ? 'border-blue-500 bg-blue-50 shadow-[2px_2px_0px_#3b82f6] dark:bg-slate-800' : 'border-slate-200 bg-slate-50/80 dark:border-slate-800 dark:bg-slate-800/60'}`}
                  >
                    <span className={'flex items-center justify-between'}>
                      <b
                        className={
                          M
                            ? 'font-mono text-xs text-blue-600'
                            : 'font-mono text-xs text-slate-700 dark:text-slate-300'
                        }
                      >
                        {S.getDate()}
                      </b>
                      {M ? (
                        <small
                          className={'rounded bg-blue-500 px-1 text-[9px] font-bold text-white'}
                        >
                          {'今天'}
                        </small>
                      ) : null}
                    </span>
                    <span className={'space-y-0.5 overflow-hidden'}>
                      {Q.slice(0, 2).map((L) => (
                        <small
                          key={L}
                          className={
                            'block truncate rounded bg-rose-100 px-1 text-[9px] font-bold text-rose-700 dark:bg-slate-700 dark:text-pink-200'
                          }
                        >
                          {L}
                        </small>
                      ))}
                    </span>
                  </article>
                );
              })}
            </div>
          </section>
        </div>
      ) : null}
    </section>
  );
}
const pr = (n) => {
  const r = n.spec?.watchStatus?.trim();
  return r
    ? /在看|在追|doing/i.test(r)
      ? '在追'
      : /想看|wish/i.test(r)
        ? '想看'
        : /看过|已看|done/i.test(r)
          ? '已看'
          : r
    : '已收录';
};
const xv = (n, r) => n.metadata?.name || n.spec?.id || String(r);
const useSerenityBangumis = createUseBangumis(React);
const SerenityBangumiControls = createBangumiControls(React, jsxRuntime);
function BangumiPage({ runtime: runtime }) {
  const u = themeConfig?.seriesPage;
  const [x, g] = React.useState('全部');
  const bangumiState = useSerenityBangumis(x, isHalo);
  const br = bangumiState.data;
  const c = br?.items ?? [];
  const d = ['全部', '想看', '在追', '已看'];
  const f = React.useMemo(
    () => ['全部地区', ...new Set(c.map((C) => C.spec?.area?.trim()).filter((C) => !!C))],
    [c],
  );
  const [b, h] = React.useState('全部地区');
  const [N, v] = React.useState('');
  const [_, O] = React.useState(null);
  const B = c.filter((C) => {
    const A = x === '全部' || pr(C) === x;
    const j = b === '全部地区' || C.spec?.area === b;
    const S = N.trim().toLowerCase();
    return (
      A &&
      j &&
      (!S ||
        `${C.spec?.title} ${C.spec?.type} ${C.spec?.area} ${C.spec?.des}`.toLowerCase().includes(S))
    );
  });
  const k = c.map((C) => Number(C.spec?.score)).filter((C) => Number.isFinite(C) && C > 0);
  const R = k.length ? (k.reduce((C, A) => C + A, 0) / k.length).toFixed(1) : '—';
  return (
    <section
      className={'writing-center-page series-space-page space-y-8 animate-fade-in pb-12'}
      data-columns={bangumiState.columns}
    >
      <header
        className={
          'relative overflow-hidden rounded-[28px_16px_24px_18px] border-2 border-slate-800 bg-white/95 p-6 shadow-[6px_6px_0px_#f472b6] backdrop-blur-md dark:border-pink-300/80 dark:bg-slate-900/95 dark:shadow-[6px_6px_0px_#9d174d] sm:p-8'
        }
      >
        <Tape className={'-top-3 left-10 h-6 w-24 bg-pink-300/90 dark:bg-pink-600/80'} />
        <Tape className={'-top-3 right-12 h-5 w-20 bg-amber-200/90 dark:bg-amber-400/80'} />
        <div
          className={
            'relative z-10 flex flex-col justify-between gap-6 md:flex-row md:items-center'
          }
        >
          <div className={'space-y-2'}>
            <div
              className={
                'inline-flex items-center gap-2 rounded-full border border-slate-800 bg-rose-100 px-3 py-1 text-xs font-extrabold text-rose-600 shadow-[1.5px_1.5px_0px_#000] dark:bg-slate-800 dark:text-pink-300'
              }
            >
              <TvIcon className={'h-3.5 w-3.5 text-rose-500'} />
              <span>{'番册与追番 · ANIME'}</span>
              <span
                className={
                  'rounded-full border border-slate-800 bg-white px-1.5 font-mono text-[10px] font-bold text-slate-800 dark:bg-slate-900 dark:text-pink-200'
                }
              >
                {br?.total ?? c.length}
                {' 部'}
              </span>
            </div>
            <h1
              className={
                'flex items-center gap-3 font-serif text-2xl font-extrabold text-slate-900 dark:text-pink-100 sm:text-3xl'
              }
            >
              <span>{u?.title?.trim() || '番册'}</span>
              <DynamicElement className={'h-7 w-7 animate-spin-slow text-pink-400'} />
            </h1>
            <p className={'max-w-xl text-xs italic text-slate-600 dark:text-slate-300 sm:text-sm'}>
              {u?.description?.trim() || '追番是平淡日子里的治愈魔法。'}
            </p>
          </div>
          <div
            className={
              'mochi-series-stats flex items-center gap-3 rounded-2xl border-2 border-slate-800 bg-amber-50 p-3 shadow-[3px_3px_0px_#f59e0b] dark:bg-slate-800'
            }
          >
            <span className={'border-r border-slate-300 px-2 text-center dark:border-slate-700'}>
              <b className={'block font-mono text-lg font-black text-rose-600 dark:text-pink-300'}>
                {br?.total ?? c.length}
              </b>
              <small className={'text-[10px] font-bold text-slate-500'}>{'作品'}</small>
            </span>
            <span className={'px-2 text-center'}>
              <b className={'block font-mono text-lg font-black text-rose-600 dark:text-pink-300'}>
                {R}
              </b>
              <small className={'text-[10px] font-bold text-slate-500'}>{'本页均分'}</small>
            </span>
          </div>
        </div>
      </header>
      <SerenityBangumiControls state={bangumiState} statusName={x} onStatusChange={g} />
      {bangumiState.phase !== 'ready' ? null : c.length ? (
        <React.Fragment>
          <section
            className={
              'mochi-series-filters space-y-3 rounded-[22px_14px_18px_16px] border-2 border-slate-800 bg-white/95 p-4 shadow-[4px_4px_0px_#000] dark:border-pink-300/80 dark:bg-slate-900/95 dark:shadow-[4px_4px_0px_#9d174d]'
            }
          >
            <div className={'flex flex-wrap items-center justify-between gap-3'}>
              <label className={'mochi-series-search relative min-w-[220px]'}>
                <SearchIcon
                  className={
                    'absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400'
                  }
                />
                <input
                  aria-label={'搜索本页作品'}
                  value={N}
                  onChange={(C) => v(C.target.value)}
                  placeholder={'搜索本页作品名称 / 类型...'}
                  className={
                    'w-full rounded-xl border-2 border-slate-800 bg-pink-50/70 py-1.5 pl-8 pr-3 text-xs font-medium outline-none focus:border-rose-500 dark:bg-slate-800'
                  }
                />
              </label>
              <SerenityBangumiControls state={bangumiState} position={'layout'} />
            </div>
            <div className={'mochi-series-filter-bottom'}>
              <div className={'mochi-series-regions flex flex-wrap items-center gap-2 text-xs'}>
                <span className={'text-[11px] font-bold text-slate-400'}>{'本页地区筛选'}</span>
                {f.map((C) => (
                  <button
                    key={C}
                    type={'button'}
                    onClick={() => h(C)}
                    className={`cursor-pointer rounded-lg px-2.5 py-1 text-[11px] font-bold transition-all ${b === C ? 'border border-slate-800 bg-pink-200 font-black text-pink-900 shadow-[1px_1px_0px_#000] dark:bg-pink-900 dark:text-pink-100' : 'bg-slate-100 text-slate-600 hover:bg-pink-100 dark:bg-slate-800 dark:text-slate-300'}`}
                  >
                    {C}
                  </button>
                ))}
              </div>
              <SerenityBangumiControls state={bangumiState} position={'pager'} />
            </div>
          </section>
          <div
            className={
              'mochi-series-grid grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'
            }
          >
            {B.map((C, A) => {
              const j = pr(C);
              return (
                <article
                  key={xv(C, A)}
                  className={
                    'mochi-series-card group relative flex flex-col overflow-hidden rounded-[24px_14px_20px_16px] border-2 border-slate-800 bg-white shadow-[5px_5px_0px_#000] transition-all duration-300 hover:-translate-y-1 hover:shadow-[7px_7px_0px_#f472b6] dark:border-pink-300/80 dark:bg-slate-900 dark:shadow-[5px_5px_0px_#9d174d]'
                  }
                >
                  <Tape className={'-top-2 left-6 z-20 h-4 w-16 bg-pink-300/90 dark:bg-pink-600'} />
                  <button
                    type={'button'}
                    onClick={() => O(C)}
                    className={
                      'mochi-series-cover relative h-64 cursor-pointer overflow-hidden bg-slate-900 text-left'
                    }
                  >
                    <span className={'absolute inset-0'}>
                      {C.spec?.cover ? (
                        <img
                          src={C.spec.cover}
                          alt={C.spec?.title}
                          loading={'eager'}
                          decoding={'async'}
                          referrerPolicy={'no-referrer'}
                          className={
                            'h-full w-full object-cover transition-transform duration-500 group-hover:scale-105'
                          }
                        />
                      ) : (
                        <EmptyState className={'is-image'} label={'暂无封面'} />
                      )}
                    </span>
                    <span
                      className={
                        'absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-black/20'
                      }
                    />
                    <span className={'absolute right-3 top-3 z-10 flex flex-col items-end gap-1.5'}>
                      <b
                        className={`rounded-xl border-2 border-slate-800 px-2.5 py-1 text-[11px] font-black shadow-[2px_2px_0px_#000] ${j === '在追' ? 'bg-rose-500 text-white' : j === '已看' ? 'bg-emerald-500 text-white' : j === '想看' ? 'bg-amber-400 text-slate-900' : 'bg-slate-600 text-white'}`}
                      >
                        {j}
                      </b>
                      <small
                        className={
                          'rounded-lg border border-white/20 bg-black/60 px-2 py-0.5 font-mono text-[10px] text-white backdrop-blur-sm'
                        }
                      >
                        {C.spec?.area || '未知地区'}
                      </small>
                    </span>
                    <span
                      className={
                        'absolute bottom-3 left-3 flex items-center gap-1 rounded-xl border-2 border-slate-800 bg-amber-400 px-2.5 py-1 text-xs font-black text-slate-950 shadow-[2px_2px_0px_#000]'
                      }
                    >
                      <StarIcon className={'h-3.5 w-3.5 fill-current'} />
                      {C.spec?.score || '—'}
                    </span>
                    <small
                      className={
                        'absolute bottom-3 right-3 rounded-md bg-white/20 px-2 py-0.5 font-mono text-[10px] text-white backdrop-blur-sm'
                      }
                    >
                      {C.spec?.type || '动画'}
                    </small>
                  </button>
                  <div
                    className={
                      'mochi-series-copy flex flex-1 flex-col justify-between space-y-3 p-4'
                    }
                  >
                    <div>
                      <h2
                        onClick={() => O(C)}
                        className={
                          'mochi-series-title line-clamp-1 cursor-pointer font-serif text-base font-black text-slate-900 transition-colors hover:text-rose-500 dark:text-pink-100'
                        }
                      >
                        {C.spec?.title || '未命名作品'}
                      </h2>
                      <p
                        className={
                          'mt-1 line-clamp-1 text-[11px] font-medium text-slate-500 dark:text-slate-400'
                        }
                      >
                        {C.spec?.area || '未知地区'}
                        {' · '}
                        {C.spec?.type || '动画'}
                      </p>
                    </div>
                    <footer
                      className={
                        'space-y-2 border-t border-dashed border-pink-200 pt-2 dark:border-pink-900/60'
                      }
                    >
                      <span
                        className={
                          'flex items-center justify-between font-mono text-[11px] font-bold text-slate-500'
                        }
                      >
                        <i className={'flex items-center gap-1 not-italic'}>
                          <LibraryIcon className={'h-3 w-3 text-rose-400'} />
                          {C.spec?.totalCount || '集数未知'}
                        </i>
                        <i className={'flex items-center gap-1 not-italic'}>
                          <EyeIcon className={'h-3 w-3 text-rose-400'} />
                          {C.spec?.view || '—'}
                        </i>
                      </span>
                      <button
                        type={'button'}
                        onClick={() => O(C)}
                        className={
                          'flex items-center justify-center gap-1 rounded-xl border border-slate-800 bg-rose-500 py-1.5 text-[11px] font-black text-white shadow-[1px_1px_0px_#000]'
                        }
                      >
                        {'查看作品'}
                        <ExternalLinkIcon className={'h-3 w-3'} />
                      </button>
                    </footer>
                  </div>
                </article>
              );
            })}
          </div>
          {B.length ? null : (
            <EmptyState className={'is-large panel'} label={'当前筛选下暂无番剧'} />
          )}
        </React.Fragment>
      ) : (
        <EmptyState
          className={'is-large panel'}
          label={'番册暂无数据'}
          hint={'请确认该分类有收藏，并在 Bilibili 开启公开追番追剧。'}
        />
      )}
      <SerenityBangumiControls state={bangumiState} position={'bottom'} />
      {_ ? (
        <div
          ref={(element) => attachViewportModal(element, () => O(null))}
          className={'project-detail-overlay'}
          data-modal-initial-focus
          tabIndex={-1}
          role={'dialog'}
          aria-modal={'true'}
        >
          <section
            className={
              'relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-[28px_16px_24px_18px] border-2 border-slate-800 bg-white p-6 shadow-[8px_8px_0px_#f472b6] dark:border-pink-300 dark:bg-slate-900 sm:p-8'
            }
          >
            <Tape className={'-top-3 left-10 h-5 w-24 bg-pink-300'} />
            <button
              type={'button'}
              onClick={() => O(null)}
              aria-label={'关闭番剧详情'}
              className={'project-dialog-close'}
            >
              {'\u00d7'}
            </button>
            <div className={'grid gap-6 sm:grid-cols-[220px_1fr]'}>
              {_.spec?.cover ? (
                <img
                  src={_.spec.cover}
                  alt={_.spec.title}
                  decoding={'async'}
                  referrerPolicy={'no-referrer'}
                  className={
                    'aspect-[3/4] w-full rounded-2xl border-2 border-slate-800 object-cover shadow-[4px_4px_0px_#000]'
                  }
                />
              ) : null}
              <div className={'space-y-4'}>
                <span
                  className={
                    'inline-flex rounded-full border border-slate-800 bg-rose-500 px-3 py-1 text-xs font-black text-white'
                  }
                >
                  {pr(_)}
                </span>
                <h2 className={'font-serif text-2xl font-black text-slate-900 dark:text-pink-100'}>
                  {_.spec?.title}
                </h2>
                <p className={'text-xs font-bold text-slate-400'}>
                  {_.spec?.type || '动画'}
                  {' · '}
                  {_.spec?.area || '未知地区'}
                  {' · '}
                  {_.spec?.totalCount || '集数未知'}
                </p>
                <p
                  className={
                    'rounded-2xl border-l-4 border-rose-400 bg-pink-50/60 p-4 text-sm leading-7 text-slate-700 dark:bg-slate-800 dark:text-slate-200'
                  }
                >
                  {_.spec?.des || '这部作品暂时没有简介。'}
                </p>
                <div className={'flex items-center gap-4'}>
                  <span
                    className={
                      'flex items-center gap-1 font-mono text-sm font-black text-amber-500'
                    }
                  >
                    <StarIcon className={'h-4 w-4 fill-current'} />
                    {_.spec?.score || '—'}
                  </span>
                  <span className={'flex items-center gap-1 text-xs text-slate-500'}>
                    <EyeIcon className={'h-4 w-4'} />
                    {_.spec?.view || '—'}
                  </span>
                  <HeartIcon className={'h-4 w-4 text-rose-500'} />
                </div>
                {_.spec?.url ? (
                  <a
                    href={_.spec.url}
                    target={'_blank'}
                    rel={'noreferrer'}
                    className={
                      'inline-flex items-center gap-2 rounded-xl border-2 border-slate-800 bg-rose-500 px-4 py-2 text-xs font-black text-white shadow-[2px_2px_0px_#000]'
                    }
                  >
                    {'前往作品页'}
                    <ExternalLinkIcon className={'h-4 w-4'} />
                  </a>
                ) : null}
              </div>
            </div>
          </section>
        </div>
      ) : null}
    </section>
  );
}
const hv = {
  开发: '代码、架构与长期维护',
  前端: '组件、体验与工程实践',
  设计: '排版、界面与视觉秩序',
  生活: '普通日子与沿途片段',
  阅读: '书页、摘录与重新理解',
  摄影: '光线、地点与被保存的瞬间',
};
const Ym = [
  'from-rose-400 to-pink-500',
  'from-sky-400 to-cyan-500',
  'from-amber-400 to-orange-500',
  'from-violet-400 to-fuchsia-500',
  'from-emerald-400 to-teal-500',
  'from-indigo-400 to-blue-500',
];
const Gm = [
  'bg-rose-50 dark:bg-rose-950/40',
  'bg-amber-50 dark:bg-amber-950/40',
  'bg-sky-50 dark:bg-sky-950/40',
  'bg-violet-50 dark:bg-violet-950/40',
  'bg-emerald-50 dark:bg-emerald-950/40',
  'bg-orange-50 dark:bg-orange-950/40',
];
function bv(n) {
  return Object.entries(hv).find(([u]) => n.includes(u))?.[1] || `关于「${n}」的持续记录`;
}
function gv(n) {
  const r = n ? new Date(n) : null;
  return r && !Number.isNaN(r.getTime()) ? String(r.getFullYear()) : '';
}
function yv(n) {
  const r = n ? new Date(n) : null;
  return !r || Number.isNaN(r.getTime())
    ? n || '尚未记录'
    : `${String(r.getMonth() + 1).padStart(2, '0')}月${String(r.getDate()).padStart(2, '0')}日`;
}
function ContentIndexPage({ runtime: runtime }) {
  const { openPost: openPost } = runtime;
  const c = themeConfig?.indexPage;
  const [d, f] = React.useState(null);
  const [x, g] = React.useState(null);
  const b = React.useMemo(
    () =>
      isHalo
        ? categories.map((A) => ({
            name: A.spec?.displayName?.trim() || '未分类',
            count: Number(A.postCount ?? A.status?.postCount ?? 0),
            permalink: A.status?.permalink?.trim() || '#',
          }))
        : Array.from(new Set(currentPosts.map((A) => A.category))).map((A) => ({
            name: A,
            count: currentPosts.filter((j) => j.category === A).length,
            permalink: '#',
          })),
    [],
  );
  const h = React.useMemo(
    () =>
      (isHalo
        ? tags.map((j) => ({
            name: j.spec?.displayName?.trim() || '未命名',
            count: Number(j.postCount ?? j.status?.postCount ?? 0),
            permalink: j.status?.permalink?.trim() || '#',
          }))
        : Array.from(new Set(currentPosts.flatMap((j) => j.tags))).map((j) => ({
            name: j,
            count: currentPosts.filter((S) => S.tags.includes(j)).length,
            permalink: '#',
          }))
      ).sort((j, S) => S.count - j.count || j.name.localeCompare(S.name, 'zh-CN')),
    [],
  );
  const N = React.useMemo(() => {
    const A = currentPosts.reduce((j, S) => {
      const T = gv(S.publishedAt || S.date);
      T && (j[T] = (j[T] || 0) + 1);
      return j;
    }, {});
    return Object.entries(A).sort(([j], [S]) => Number(S) - Number(j));
  }, []);
  const v = React.useMemo(
    () => currentPosts.filter((A) => (d ? A.category === d : x ? A.tags.includes(x) : !0)),
    [d, x],
  );
  const _ = Math.max(1, ...b.map((A) => A.count));
  const O = Math.max(1, ...N.map(([, A]) => A));
  const B = siteStats?.post ?? postPaging?.total ?? currentPosts.length;
  const k = (A) => {
    if (isHalo) {
      const target = categories.find((item) => item.spec?.displayName === A)?.status?.permalink;
      if (target) {
        window.location.assign(target);
        return;
      }
    }
    f((j) => (j === A ? null : A));
    g(null);
  };
  const R = (A) => {
    if (isHalo) {
      const target = tags.find((item) => item.spec?.displayName === A)?.status?.permalink;
      if (target) {
        window.location.assign(target);
        return;
      }
    }
    g((j) => (j === A ? null : A));
    f(null);
  };
  const C = () => {
    f(null);
    g(null);
  };
  return (
    <section className={'writing-center-page index-space-page space-y-8 animate-fade-in'}>
      <header
        className={
          'relative overflow-hidden rounded-[28px_16px_24px_18px] border-2 border-slate-800 bg-white p-6 shadow-[6px_6px_0px_#f472b6] dark:border-pink-300/80 dark:bg-slate-900 dark:shadow-[6px_6px_0px_#9d174d] sm:p-8'
        }
      >
        <Tape className={'-top-3 left-10 h-6 w-24 bg-pink-300/90 dark:bg-pink-600/80'} />
        <Tape className={'-top-3 right-12 h-5 w-20 bg-amber-200/90 dark:bg-amber-400/80'} />
        <div className={'flex flex-col justify-between gap-6 md:flex-row md:items-center'}>
          <div className={'space-y-2'}>
            <div
              className={
                'inline-flex items-center gap-2 rounded-full border border-slate-800 bg-rose-100 px-3 py-1 text-xs font-extrabold text-rose-600 shadow-[1.5px_1.5px_0px_#000] dark:bg-slate-800 dark:text-pink-300'
              }
            >
              <FolderTreeIcon className={'h-3.5 w-3.5 text-sky-500'} />
              <span>{'索引 · INDEX'}</span>
              <span
                className={
                  'rounded-full border border-slate-800 bg-white px-1.5 font-mono text-[10px] dark:bg-slate-900'
                }
              >
                {String(b.length).padStart(2, '0')}
                {' / '}
                {String(h.length).padStart(2, '0')}
              </span>
            </div>
            <h1
              className={
                'flex items-center gap-2 font-serif text-2xl font-extrabold text-slate-900 dark:text-pink-100 sm:text-3xl'
              }
            >
              <span>{c?.title?.trim() || '索引'}</span>
              <DynamicElement className={'h-6 w-6 animate-spin-slow text-pink-400'} />
            </h1>
            <p className={'text-xs italic text-slate-600 dark:text-slate-300 sm:text-sm'}>
              {c?.description?.trim() || '不追随推荐，只沿着一个词、一段时间，找回曾经写下的自己。'}
            </p>
          </div>
          <div
            className={
              'flex items-center gap-3 rounded-2xl border-2 border-slate-800 bg-amber-50 p-3 shadow-[3px_3px_0px_#f59e0b] dark:bg-slate-800'
            }
          >
            <span className={'border-r border-slate-300 px-2 text-center dark:border-slate-700'}>
              <b className={'block font-mono text-lg font-black text-rose-600 dark:text-pink-300'}>
                {B}
              </b>
              <small className={'text-[10px] font-bold text-slate-500'}>{'文章'}</small>
            </span>
            <span className={'border-r border-slate-300 px-2 text-center dark:border-slate-700'}>
              <b className={'block font-mono text-lg font-black text-rose-600 dark:text-pink-300'}>
                {b.length}
              </b>
              <small className={'text-[10px] font-bold text-slate-500'}>{'分类'}</small>
            </span>
            <span className={'px-2 text-center'}>
              <b className={'block font-mono text-lg font-black text-rose-600 dark:text-pink-300'}>
                {h.length}
              </b>
              <small className={'text-[10px] font-bold text-slate-500'}>{'标签'}</small>
            </span>
          </div>
        </div>
      </header>
      <section
        className={
          'space-y-3 rounded-[22px_14px_20px_16px] border-2 border-slate-800 bg-white p-4 shadow-[4px_4px_0px_#f472b6] dark:border-pink-300/80 dark:bg-slate-900 dark:shadow-[4px_4px_0px_#9d174d] sm:p-5'
        }
      >
        <header
          className={
            'flex items-center justify-between border-b border-dashed border-pink-200 pb-2 dark:border-pink-900/60'
          }
        >
          <span className={'flex items-center gap-2'}>
            <LayersIcon className={'h-4 w-4 text-sky-500'} />
            <h2 className={'font-serif text-sm font-extrabold text-slate-900 dark:text-pink-100'}>
              {'时间刻度'}
            </h2>
          </span>
          <small className={'font-mono text-[11px] font-bold text-slate-400'}>
            {'按真实发布时间统计'}
          </small>
        </header>
        <div className={'space-y-3'}>
          {N.map(([A, j]) => (
            <div key={A} className={'flex items-center gap-4'}>
              <span className={'flex shrink-0 items-center gap-2 font-mono'}>
                <strong className={'text-base font-black text-slate-900 dark:text-pink-200'}>
                  {A}
                </strong>
                <small
                  className={
                    'rounded-full border border-slate-800 bg-sky-100 px-2 py-0.5 text-xs font-extrabold text-sky-800'
                  }
                >
                  {j}
                  {' 篇'}
                </small>
              </span>
              <span
                className={
                  'relative h-3 flex-1 overflow-hidden rounded-full border-2 border-slate-800 bg-slate-100 dark:bg-slate-800'
                }
              >
                <i
                  className={
                    'block h-full rounded-full bg-gradient-to-r from-sky-400 via-rose-400 to-amber-400'
                  }
                  style={{
                    width: `${Math.max(8, (j / O) * 100)}%`,
                  }}
                />
              </span>
            </div>
          ))}
          {N.length ? null : <EmptyState label={'暂无时间数据'} />}
        </div>
      </section>
      <div className={'grid grid-cols-1 gap-6 lg:grid-cols-12'}>
        <section
          className={
            'space-y-4 rounded-[24px_14px_22px_16px] border-2 border-slate-800 bg-white p-5 shadow-[5px_5px_0px_#f472b6] dark:border-pink-300/80 dark:bg-slate-900 dark:shadow-[5px_5px_0px_#9d174d] lg:col-span-5'
          }
        >
          <header
            className={
              'flex items-center justify-between border-b-2 border-dashed border-pink-200 pb-3 dark:border-pink-900/60'
            }
          >
            <span className={'flex items-center gap-2'}>
              <FolderTreeIcon className={'h-4 w-4 text-rose-500'} />
              <h2
                className={'font-serif text-base font-extrabold text-slate-900 dark:text-pink-100'}
              >
                {'分类目录'}
              </h2>
            </span>
            <small className={'text-[11px] font-bold text-slate-400'}>
              {'每个领域拥有自己的色彩'}
            </small>
          </header>
          <div className={'space-y-3'}>
            {b.map((A, j) => {
              const S = d === A.name;
              return (
                <button
                  key={A.name}
                  type={'button'}
                  onClick={() => k(A.name)}
                  className={`relative block w-full cursor-pointer overflow-hidden rounded-2xl border-2 p-3.5 text-left transition-all ${S ? 'scale-[1.01] border-rose-500 bg-rose-50 shadow-[3px_3px_0px_#f472b6] dark:bg-slate-800' : 'border-slate-800 bg-slate-50/70 hover:-translate-y-0.5 hover:border-rose-400 hover:bg-pink-50/50 dark:bg-slate-800/50'}`}
                >
                  <span className={'flex items-start justify-between gap-3'}>
                    <span className={'min-w-0 space-y-1'}>
                      <span className={'flex items-center gap-2'}>
                        <b className={'font-mono text-xs font-black text-rose-500'}>
                          {String(j + 1).padStart(2, '0')}
                        </b>
                        <strong
                          className={
                            'truncate font-serif text-sm font-extrabold text-slate-900 dark:text-pink-100'
                          }
                        >
                          {A.name}
                        </strong>
                      </span>
                      <small
                        className={'block truncate text-[11px] text-slate-500 dark:text-slate-400'}
                      >
                        {bv(A.name)}
                      </small>
                    </span>
                    <b
                      className={
                        'shrink-0 rounded-lg border border-slate-800 bg-white px-2 py-0.5 font-mono text-xs font-black text-slate-700 shadow-[1px_1px_0px_#000] dark:bg-slate-900 dark:text-slate-300'
                      }
                    >
                      {String(A.count).padStart(2, '0')}
                    </b>
                  </span>
                  <span
                    className={
                      'mt-3 block h-1.5 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700'
                    }
                  >
                    <i
                      className={`block h-full rounded-full bg-gradient-to-r ${Ym[j % Ym.length]}`}
                      style={{
                        width: `${Math.max(12, (A.count / _) * 100)}%`,
                      }}
                    />
                  </span>
                </button>
              );
            })}
            {b.length ? null : <EmptyState label={'暂无分类数据'} />}
          </div>
        </section>
        <section
          className={
            'space-y-4 rounded-[24px_14px_22px_16px] border-2 border-slate-800 bg-white p-5 shadow-[5px_5px_0px_#f472b6] dark:border-pink-300/80 dark:bg-slate-900 dark:shadow-[5px_5px_0px_#9d174d] lg:col-span-7'
          }
        >
          <header
            className={
              'flex items-center justify-between border-b-2 border-dashed border-pink-200 pb-3 dark:border-pink-900/60'
            }
          >
            <span className={'flex items-center gap-2'}>
              <TagIcon className={'h-4 w-4 text-rose-500'} />
              <h2
                className={'font-serif text-base font-extrabold text-slate-900 dark:text-pink-100'}
              >
                {'标签拼图'}
              </h2>
            </span>
            <small className={'text-[11px] font-bold text-slate-400'}>
              {'热度决定形状，颜色区分轨道'}
            </small>
          </header>
          <div className={'grid grid-cols-2 gap-2.5 sm:grid-cols-3'}>
            {h.map((A, j) => {
              const S = x === A.name;
              return (
                <button
                  key={A.name}
                  type={'button'}
                  onClick={() => R(A.name)}
                  className={`relative flex cursor-pointer items-center justify-between gap-1.5 rounded-xl border-2 p-2.5 text-left transition-all ${Gm[j % Gm.length]} ${S ? 'scale-[1.03] border-rose-500 shadow-[2px_2px_0px_#000]' : 'border-slate-800 hover:-translate-y-0.5 hover:border-rose-400'}`}
                >
                  <span className={'flex min-w-0 items-center gap-1'}>
                    {j < 3 ? (
                      <small
                        className={
                          'shrink-0 rounded border border-rose-300 bg-rose-100 px-1 text-[9px] font-black text-rose-600'
                        }
                      >
                        {'HOT'}
                      </small>
                    ) : null}
                    <strong className={'truncate text-xs font-bold'}>
                      {'#'}
                      {A.name}
                    </strong>
                  </span>
                  <b className={'shrink-0 font-mono text-[10px] font-black text-slate-400'}>
                    {String(A.count).padStart(2, '0')}
                  </b>
                </button>
              );
            })}
            {h.length ? null : (
              <div className={'col-span-full'}>
                <EmptyState label={'暂无标签数据'} />
              </div>
            )}
          </div>
        </section>
      </div>
      {d || x ? (
        <section
          className={
            'space-y-4 rounded-[24px_14px_22px_16px] border-2 border-slate-800 bg-rose-50/90 p-5 shadow-[4px_4px_0px_#f472b6] dark:bg-slate-800/90'
          }
        >
          <header
            className={
              'flex items-center justify-between border-b-2 border-dashed border-rose-300 pb-2'
            }
          >
            <span className={'flex items-center gap-2'}>
              <FilterIcon className={'h-4 w-4 text-rose-500'} />
              <h2 className={'text-sm font-extrabold text-slate-900 dark:text-pink-100'}>
                {'筛选结果：'}
                {d ? `分类「${d}」` : `标签「${x}」`}
              </h2>
            </span>
            <button
              type={'button'}
              onClick={C}
              className={'cursor-pointer text-xs font-bold text-rose-500 hover:underline'}
            >
              {'清除筛选'}
            </button>
          </header>
          <div className={'grid grid-cols-1 gap-3 sm:grid-cols-2'}>
            {v.map((A) => (
              <button
                key={A.id}
                type={'button'}
                onClick={() => openPost(A)}
                className={
                  'flex cursor-pointer items-center gap-3 rounded-xl border-2 border-slate-800 bg-white p-3 text-left shadow-[2px_2px_0px_#000] transition-all hover:-translate-y-0.5 dark:bg-slate-900'
                }
              >
                <span
                  className={
                    'h-12 w-12 shrink-0 overflow-hidden rounded-lg border border-slate-800 bg-slate-100'
                  }
                >
                  {A.cover ? (
                    <img
                      src={A.cover}
                      alt={''}
                      loading={'eager'}
                      decoding={'async'}
                      className={'h-full w-full object-cover'}
                    />
                  ) : (
                    <TagsIcon className={'m-3 h-5 w-5 text-slate-400'} />
                  )}
                </span>
                <span className={'min-w-0 flex-1'}>
                  <strong
                    className={'block truncate text-xs font-bold text-slate-900 dark:text-pink-100'}
                  >
                    {A.title}
                  </strong>
                  <small className={'mt-0.5 block truncate text-[10px] text-slate-500'}>
                    {yv(A.publishedAt || A.date)}
                    {' · '}
                    {A.readTime}
                  </small>
                </span>
                <ArrowUpRightIcon className={'h-4 w-4 shrink-0 text-rose-400'} />
              </button>
            ))}
            {v.length ? null : (
              <div className={'col-span-full'}>
                <EmptyState label={'该索引下暂无文章'} />
              </div>
            )}
          </div>
        </section>
      ) : null}
    </section>
  );
}
const Xm = 'serenity-footprint-embed-style';
function jv(n) {
  try {
    const r = n.contentDocument;
    const u = r?.body
      ? Array.from(r.body.children).find((d) => d.classList.contains('footprint-container'))
      : void 0;
    if (!r?.head || !u || r.body.id !== 'footprint-page') return;
    r.documentElement.setAttribute('data-serenity-footprint-embed', '');
    r.body.setAttribute('data-serenity-footprint-embed', '');
    let c = r.getElementById(Xm);
    c || ((c = r.createElement('style')), (c.id = Xm), r.head.append(c));
    c.textContent = `
      html[data-serenity-footprint-embed],
      body#footprint-page[data-serenity-footprint-embed] {
        width: 100% !important;
        height: 100% !important;
        min-width: 0 !important;
        min-height: 0 !important;
        margin: 0 !important;
        overflow: hidden !important;
      }

      body#footprint-page[data-serenity-footprint-embed]
        > :not(.footprint-container):not(script):not(style):not(link) {
        display: none !important;
        visibility: hidden !important;
        pointer-events: none !important;
      }

      body#footprint-page[data-serenity-footprint-embed] > .footprint-container,
      body#footprint-page[data-serenity-footprint-embed] #footprint-map {
        width: 100% !important;
        height: 100% !important;
        min-width: 0 !important;
        min-height: 0 !important;
      }
    `;
  } catch {}
}
const useSerenityFootprints = createUseFootprints(React);
const _DynamicElement3 = createFootprintMap(React, jsxRuntime, jv);
const Nv = ['content', 'comment', 'text', 'quote', 'hotComment', 'hot_comment'];
const wv = ['music', 'source', 'song', 'songName', 'title', 'name'];
const Dv = ['likedCount', 'likeCount', 'likes', 'praise', 'praiseCount'];
const _v = ['user', 'nickname', 'author', 'username', 'artistsname'];
function Cv(n) {
  try {
    const r = new URL(n);
    r.hostname === 'api.yanxi520.cn' &&
      /\/wyyrp\.php$/i.test(r.pathname) &&
      (r.searchParams.has('msg') || r.searchParams.set('msg', '3778678'),
      r.searchParams.has('type') || r.searchParams.set('type', 'json'));
    return r.toString();
  } catch {
    return n;
  }
}
function Sv(n, proxyEnabled = false) {
  const r = Cv(n);
  if (proxyEnabled !== true) return [r];
  try {
    const u = new URL(r);
    if (!/^https?:$/.test(u.protocol) || u.username || u.password) return [r];
    return [
      r,
      `https://corsproxy.io/?url=${encodeURIComponent(r)}`,
      `https://api.allorigins.win/raw?url=${encodeURIComponent(r)}`,
    ];
  } catch {
    return [r];
  }
}
function eo(n, r) {
  for (const u of r) {
    const c = n[u];
    if (typeof c == 'string' && c.trim()) return c.trim();
    if (typeof c == 'number' && Number.isFinite(c)) return c;
    if (c && typeof c == 'object') {
      const d = c;
      const f = d.name ?? d.title;
      if (typeof f == 'string' && f.trim()) return f.trim();
    }
  }
}
function Gd(n) {
  return n
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/^[“”‘’"']+|[“”‘’"']+$/g, '')
    .trim();
}
function Av(n, r) {
  if (typeof n == 'number')
    return `${new Intl.NumberFormat('zh-CN', {
      notation: 'compact',
      maximumFractionDigits: 1,
    }).format(n)} 赞`;
  if (typeof n == 'string' && n.trim()) {
    const u = n.trim();
    return /赞$/.test(u) ? u : `${u} 赞`;
  }
  return r;
}
function So(n, r) {
  if (typeof n == 'string') {
    const d = Gd(n);
    return d
      ? {
          ...r,
          text: d,
        }
      : null;
  }
  if (Array.isArray(n)) {
    for (const d of n) {
      const f = So(d, r);
      if (f) return f;
    }
    return null;
  }
  if (!n || typeof n != 'object') return null;
  const u = n;
  const c = eo(u, Nv);
  if (typeof c == 'string') {
    const d = eo(u, wv);
    const f = eo(u, Dv);
    const x = eo(u, _v);
    return {
      text: Gd(c),
      topic: typeof d == 'string' ? d : r.topic,
      likes:
        f !== void 0 ? Av(f, r.likes) : typeof x == 'string' ? `@${x.replace(/^@/, '')}` : r.likes,
    };
  }
  for (const d of ['data', 'result', 'detail']) {
    const f = So(u[d], r);
    if (f) return f;
  }
  return null;
}
function Ev({
  enabled: enabled,
  endpoint: endpoint,
  text: text,
  topic: topic,
  proxyEnabled = false,
}) {
  const d = {
    text: Gd(text),
    topic: topic,
    likes: '',
  };
  const f = {
    text: '',
    topic: '',
    likes: '',
  };
  const [x, g] = React.useState(enabled ? f : d);
  React.useEffect(() => {
    const b = endpoint?.trim();
    if (!enabled) {
      g(d);
      return;
    }
    g(f);
    if (!b) return;
    const h = new AbortController();
    const N = window.setTimeout(() => h.abort(), 3e4);
    (async () => {
      for (const _ of Sv(b, proxyEnabled))
        try {
          const O = await fetch(_, {
            credentials: 'omit',
            referrerPolicy: 'no-referrer',
            cache: 'no-store',
            headers: {
              Accept: 'application/json, text/plain;q=0.9',
            },
            mode: 'cors',
            signal: h.signal,
          });
          if (!O.ok) continue;
          const B = await O.text();
          try {
            const k = So(JSON.parse(B), f);
            if (k?.text) return k;
          } catch {
            const k = So(
              B.replace(
                /\\n/g,
                `
`,
              ),
              f,
            );
            if (k?.text) return k;
          }
        } catch {
          if (h.signal.aborted) break;
        }
      return null;
    })()
      .then((_) => {
        _?.text && g(_);
      })
      .catch(() => g(f))
      .finally(() => window.clearTimeout(N));
    return () => {
      window.clearTimeout(N);
      h.abort();
    };
  }, [enabled, endpoint, text, topic, proxyEnabled]);
  return x;
}
const Qm = [
  '一月',
  '二月',
  '三月',
  '四月',
  '五月',
  '六月',
  '七月',
  '八月',
  '九月',
  '十月',
  '十一月',
  '十二月',
];
const Mv = [
  '隆冬',
  '冬末',
  '初春',
  '仲春',
  '暮春',
  '初夏',
  '盛夏',
  '盛夏',
  '初秋',
  '深秋',
  '初冬',
  '隆冬',
];
const Tv = {
  book: BookMarkedIcon,
  music: Music2Icon,
  game: Gamepad2Icon,
  activity: ActivityIcon,
};
const Bv = [
  {
    name: '阅读',
    current: 12,
    target: 20,
  },
  {
    name: '散步',
    current: 8,
    target: 15,
  },
  {
    name: '早睡',
    current: 6,
    target: 20,
  },
];
const zv = [
  {
    icon: 'book',
    label: '正在读',
    content: '《献给阿尔吉侬的花束》',
  },
  {
    icon: 'music',
    label: '最近听',
    content: '夏夜晚风',
  },
  {
    icon: 'game',
    label: '最近玩',
    content: 'GRIS',
  },
];
const Fv = [
  {
    title: '博客周年',
    date: '2026-08-02',
    marker: '',
  },
  {
    title: '第一次独自旅行',
    date: '2025-07-21',
    marker: '',
  },
];
const Rv = [
  {
    title: '读完两本搁置的书',
    description: '慢慢读，不把阅读变成新的任务。',
    progress: 58,
    completed: !1,
    completionText: '',
  },
  {
    title: '去海边看完整的日落',
    description: '把沿途的风也一起记下来。',
    progress: 100,
    completed: !0,
    completionText: '完成',
  },
];
const to = (n) =>
  typeof n == 'object' && n !== null && 'realNode' in n && n.realNode ? n.realNode : n;
const ao = (n, r, u) => {
  if (!n) return;
  const c = new Date(n);
  if (!(Number.isNaN(c.getTime()) || c.getFullYear() !== r || c.getMonth() !== u))
    return c.getDate();
};
const Zm = (n) => {
  const r = n ? new Date(n).getTime() : 0;
  return Number.isNaN(r) ? 0 : r;
};
const Ov = (n, r) => {
  const u = n.match(/(\d{1,2})月(\d{1,2})日/);
  return u ? new Date(r, Number(u[1]) - 1, Number(u[2])).toISOString() : void 0;
};
const m1 = (n) => {
  const r = n.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/);
  if (r) return new Date(Number(r[1]), Number(r[2]) - 1, Number(r[3]));
};
const Lv = (n) => {
  const r = m1(n);
  return r
    ? `${r.getFullYear()} · ${String(r.getMonth() + 1).padStart(2, '0')} · ${String(r.getDate()).padStart(2, '0')}`
    : n;
};
const Uv = (n, r) => {
  const u = m1(n);
  if (!u) return '纪念';
  const c = new Date(r.getFullYear(), r.getMonth(), r.getDate());
  let d = new Date(c.getFullYear(), u.getMonth(), u.getDate());
  d < c && (d = new Date(c.getFullYear() + 1, u.getMonth(), u.getDate()));
  const f = Math.round((d.getTime() - c.getTime()) / 864e5);
  if (f === 0) return '今天';
  if (f > 0) return `${f}天后`;
  const x = Math.abs(f);
  return x >= 365 ? `${Math.floor(x / 365)}年前` : `${x}天前`;
};
function LifePage({ runtime: runtime }) {
  const monthPosts = useSerenityPostPage(
    {
      page: 1,
      size: 100,
      year: new Date().getFullYear(),
      month: new Date().getMonth() + 1,
    },
    {
      enabled: isHalo,
    },
  );
  const footprintState = useSerenityFootprints(isHalo);
  const ud = footprintState.items;
  const r = new Date();
  const u = r.getFullYear();
  const c = r.getMonth();
  const d = new Date(u, c + 1, 0).getDate();
  const f = (new Date(u, c, 1).getDay() + 6) % 7;
  const [x, g] = React.useState(r.getDate());
  const [b, h] = React.useState(0);
  const [N, v] = React.useState(!1);
  const _ = React.useMemo(() => {
    const L = new Map();
    const ee = (re) => {
      const pe = L.get(re) || {
        posts: 0,
        moments: 0,
        photos: 0,
        footprints: 0,
        titles: [],
        footprintNames: [],
      };
      L.set(re, pe);
      return pe;
    };
    (isHalo ? (monthPosts.data?.items ?? []).map(normalizePost) : currentPosts).forEach((re) => {
      const pe = ao(re.publishedAt || (isHalo ? void 0 : Ov(re.date, u)), u, c);
      if (!pe) return;
      const ne = ee(pe);
      ne.posts += 1;
      ne.titles.push(re.title);
    });
    moments.forEach((re) => {
      const pe = ao(re.releaseTime, u, c);
      pe && (ee(pe).moments += 1);
    });
    photos.forEach((re) => {
      const pe = ao(re.createdAt, u, c);
      pe && (ee(pe).photos += 1);
    });
    ud.forEach((re) => {
      const pe = ao(re.createdAt, u, c);
      if (!pe) return;
      const ne = ee(pe);
      ne.footprints += 1;
      ne.footprintNames.push(re.name);
    });
    return L;
  }, [c, u, ud, monthPosts.data]);
  const O = [..._.values()].filter((L) => L.posts + L.moments + L.photos + L.footprints > 0).length;
  const B = [..._.values()].reduce((L, ee) => L + ee.footprints, 0);
  const k = [...ud].sort((L, ee) => Zm(ee.createdAt) - Zm(L.createdAt));
  const R = k.length ? k[b % k.length] : void 0;
  const C = themeConfig?.lifeTodayImageUrl?.trim() || themeConfig?.lifeTodayImage?.trim() || '';
  React.useEffect(() => v(!1), [C]);
  const A = isHalo
    ? (themeConfig?.lifeHabits ?? [])
        .flatMap((L) => {
          const ee = to(L);
          return ee.name?.trim()
            ? [
                {
                  name: ee.name.trim(),
                  current: Math.max(0, Number(ee.current ?? 0)),
                  target: Math.max(1, Number(ee.target ?? 1)),
                },
              ]
            : [];
        })
        .slice(0, 3)
    : Bv;
  const j = isHalo
    ? (themeConfig?.lifeCurrentItems ?? [])
        .flatMap((L) => {
          const ee = to(L);
          return ee.label?.trim() && ee.content?.trim()
            ? [
                {
                  icon: ee.icon?.trim() || 'activity',
                  label: ee.label.trim(),
                  content: ee.content.trim(),
                },
              ]
            : [];
        })
        .slice(0, 3)
    : zv;
  const S = isHalo
    ? (themeConfig?.lifeAnniversaries ?? []).flatMap((L) => {
        const ee = to(L);
        return ee.title?.trim() && ee.date?.trim()
          ? [
              {
                title: ee.title.trim(),
                date: ee.date.trim(),
                marker: ee.marker?.trim() || '',
              },
            ]
          : [];
      })
    : Fv;
  const T = isHalo
    ? (themeConfig?.lifeWishes ?? []).flatMap((L) => {
        const ee = to(L);
        if (!ee.title?.trim()) return [];
        const re = ee.completionText?.trim() || '';
        const pe = !!re;
        return [
          {
            title: ee.title.trim(),
            description: ee.description?.trim() || '',
            progress: pe ? 100 : Math.min(100, Math.max(0, Number(ee.progress ?? 0))),
            completed: pe,
            completionText: re,
          },
        ];
      })
    : Rv;
  const P = Ev({
    enabled: themeConfig?.lifeHotCommentApiEnabled ?? !1,
    proxyEnabled: themeConfig?.lifeHotCommentProxyEnabled === true,
    endpoint: themeConfig?.lifeHotCommentApiUrl,
    text: themeConfig?.lifeHotCommentText?.trim() || '',
    topic: themeConfig?.lifeHotCommentTopic?.trim() || '',
  });
  const Q = _.get(x);
  const M = Q
    ? [
        Q.posts ? `${Q.posts} 篇文章${Q.titles.length ? `：${Q.titles.join('、')}` : ''}` : '',
        Q.moments ? `${Q.moments} 条片刻` : '',
        Q.photos ? `${Q.photos} 张照片` : '',
        Q.footprints ? `${Q.footprints} 处足迹：${Q.footprintNames.join('、')}` : '',
      ]
        .filter(Boolean)
        .join(' · ')
    : '';
  return (
    <section className={'writing-center-page life-space-page space-y-8 animate-fade-in pb-12'}>
      {isHalo ? (
        <p className={'text-xs text-slate-500'}>
          {monthPosts.status === 'error'
            ? '本月文章记录加载失败，请刷新重试。'
            : monthPosts.status === 'loading'
              ? '正在加载本月文章记录…'
              : '日历统计本月最近 100 篇文章，以及最近 100 条片刻和照片中的本月记录。完整内容可前往各自页面翻页查看。'}
        </p>
      ) : null}
      <header
        className={
          'relative overflow-hidden rounded-[28px_16px_24px_18px] border-2 border-slate-800 bg-white/95 p-6 shadow-[6px_6px_0px_#f472b6] backdrop-blur-md dark:border-pink-300/80 dark:bg-slate-900/95 dark:shadow-[6px_6px_0px_#9d174d] sm:p-8'
        }
      >
        <Tape className={'-top-3 left-10 h-6 w-24 bg-pink-300/90 dark:bg-pink-600/80'} />
        <Tape className={'-top-3 right-12 h-5 w-20 bg-amber-200/90 dark:bg-amber-400/80'} />
        <div
          className={
            'relative z-10 flex flex-col justify-between gap-6 md:flex-row md:items-center'
          }
        >
          <div className={'space-y-2'}>
            <div
              className={
                'inline-flex items-center gap-2 rounded-full border border-slate-800 bg-rose-100 px-3 py-1 text-xs font-extrabold text-rose-600 shadow-[1.5px_1.5px_0px_#000] dark:bg-slate-800 dark:text-pink-300'
              }
            >
              <CalendarIcon className={'h-3.5 w-3.5 text-indigo-500'} />
              <span>{'生活足迹 · FOOTPRINTS'}</span>
              <span
                className={
                  'rounded-full border border-slate-800 bg-white px-1.5 font-mono text-[10px] font-bold text-slate-800 dark:bg-slate-900 dark:text-pink-200'
                }
              >
                {String(c + 1).padStart(2, '0')}
                {' 月'}
              </span>
            </div>
            <h1
              className={
                'flex items-center gap-3 font-serif text-2xl font-extrabold text-slate-900 dark:text-pink-100 sm:text-3xl'
              }
            >
              <span>{themeConfig?.lifePage?.title?.trim() || '生活足迹'}</span>
              <DynamicElement className={'h-7 w-7 animate-spin-slow text-pink-400'} />
            </h1>
            <p className={'max-w-xl text-xs italic text-slate-600 dark:text-slate-300 sm:text-sm'}>
              {themeConfig?.lifePage?.description?.trim() ||
                '夏日午后的黑咖啡与沿途盛开的绣球花，在清风里留下安静的时间痕迹。'}
            </p>
          </div>
          <span
            className={
              'flex items-center gap-2 rounded-full border-2 border-slate-800 bg-pink-100/90 p-1.5 shadow-[2px_2px_0px_#000] dark:bg-slate-800'
            }
          >
            <b
              className={
                'flex items-center gap-2 rounded-full border border-slate-800 bg-rose-500 px-4 py-2 text-xs font-black text-white shadow-[1.5px_1.5px_0px_#000]'
              }
            >
              <CalendarIcon className={'h-4 w-4 text-indigo-200'} />
              {'生活足迹'}
              <small className={'rounded-full bg-white/30 px-2 py-0.5 font-mono text-[10px]'}>
                {Mv[c]}
              </small>
            </b>
          </span>
        </div>
      </header>
      <section
        className={
          'relative overflow-hidden rounded-[28px_16px_24px_18px] border-2 border-slate-800 bg-white/95 p-5 shadow-[6px_6px_0px_#f472b6] dark:border-pink-300/80 dark:bg-slate-900/95 dark:shadow-[6px_6px_0px_#9d174d] sm:p-6'
        }
      >
        <Tape className={'-top-3 left-10 z-20 h-6 w-28 bg-pink-300/90 dark:bg-pink-600/80'} />
        <Oa className={'absolute -top-3 right-12 z-20 h-10 w-6 rotate-12 text-rose-400'} />
        <div className={'grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12'}>
          <article
            className={
              'group relative flex min-h-[360px] flex-col justify-end overflow-hidden rounded-2xl border-2 border-slate-800 shadow-[3px_3px_0px_#000] sm:min-h-[400px] lg:col-span-8'
            }
          >
            {R?.image ? (
              <img
                src={R.image}
                alt={R.name}
                className={
                  'absolute inset-0 h-full w-full object-cover brightness-[.92] contrast-[1.05] transition-transform duration-700 group-hover:scale-105'
                }
              />
            ) : (
              <div
                className={
                  'absolute inset-0 grid place-items-center bg-slate-100 dark:bg-slate-800'
                }
              >
                <EmptyState label={'生活足迹暂无图片'} />
              </div>
            )}
            <span
              className={
                'absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent'
              }
            />
            {R ? (
              <div className={'relative z-10 space-y-2 p-5 text-white sm:p-6'}>
                <span
                  className={
                    'inline-flex items-center gap-1.5 rounded-full border border-pink-300/60 bg-slate-900/80 px-3 py-1 font-mono text-xs font-bold text-pink-200 shadow-md backdrop-blur-md'
                  }
                >
                  <MapPinIcon className={'h-3.5 w-3.5 text-rose-400'} />
                  {R.address || R.name}
                  {' · '}
                  {Qm[c]}
                </span>
                <h2
                  className={
                    'font-serif text-2xl font-black tracking-wide drop-shadow-md sm:text-3xl'
                  }
                >
                  {R.name}
                </h2>
                {R.description ? (
                  <p className={'max-w-lg text-xs italic text-slate-200 opacity-90 sm:text-sm'}>
                    {R.description}
                  </p>
                ) : null}
              </div>
            ) : null}
            {k.length > 1 ? (
              <div
                className={
                  'absolute bottom-5 right-5 z-20 flex items-center gap-1 rounded-full border-2 border-white/40 bg-slate-900/75 p-1 text-white backdrop-blur-md'
                }
              >
                <button
                  type={'button'}
                  onClick={() => h((L) => (L - 1 + k.length) % k.length)}
                  className={'cursor-pointer rounded-full p-1.5 hover:bg-white/15'}
                >
                  <ChevronLeftIcon className={'h-4 w-4'} />
                </button>
                <span className={'px-1 font-mono text-[10px] font-black'}>
                  {b + 1}
                  {'/'}
                  {k.length}
                </span>
                <button
                  type={'button'}
                  onClick={() => h((L) => (L + 1) % k.length)}
                  className={'cursor-pointer rounded-full p-1.5 hover:bg-white/15'}
                >
                  <ChevronRightIcon className={'h-4 w-4'} />
                </button>
              </div>
            ) : null}
          </article>
          <aside
            className={
              'flex flex-col justify-between overflow-hidden rounded-2xl border-2 border-slate-800 bg-pink-50/40 shadow-[3px_3px_0px_#000] dark:bg-slate-800/60 lg:col-span-4'
            }
          >
            <div className={'relative h-48 w-full shrink-0 overflow-hidden bg-slate-950 sm:h-52'}>
              {C && !N ? (
                <img
                  src={C}
                  alt={'今日一帧'}
                  onError={() => v(!0)}
                  className={'h-full w-full object-cover'}
                />
              ) : (
                <div className={'grid h-full w-full place-items-center'}>
                  <EmptyState label={'今日一帧暂无图片'} />
                </div>
              )}
              <span
                className={
                  'absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-black/30'
                }
              />
              <b
                className={
                  'absolute left-3 top-3 flex items-center gap-1.5 rounded-full border border-pink-300/60 bg-slate-900/80 px-2.5 py-0.5 text-[11px] font-black text-white backdrop-blur-md'
                }
              >
                <CameraIcon className={'h-3 w-3 text-rose-400'} />
                {'今日一帧'}
              </b>
              <time
                className={
                  'absolute right-3 top-3 rounded-full border border-pink-300/60 bg-slate-900/80 px-2 py-0.5 font-mono text-[10px] font-black text-pink-200'
                }
              >
                {String(c + 1).padStart(2, '0')}
                {' · '}
                {String(r.getDate()).padStart(2, '0')}
              </time>
            </div>
            <div
              className={
                'flex flex-1 flex-col justify-between space-y-2 bg-white/90 p-4 dark:bg-slate-900/90'
              }
            >
              <span className={'flex items-center justify-between'}>
                <b
                  className={
                    'flex items-center gap-1 font-mono text-[11px] font-black text-rose-500 dark:text-pink-300'
                  }
                >
                  <Music2Icon className={'h-3.5 w-3.5'} />
                  {'网易云音乐 · 热评收藏'}
                </b>
                {P.likes ? (
                  <small className={'flex items-center gap-1 font-bold text-slate-500'}>
                    <HeartIcon className={'h-3.5 w-3.5 text-rose-500'} />
                    {P.likes}
                  </small>
                ) : null}
              </span>
              <p
                className={
                  'my-1 font-serif text-xs font-extrabold italic leading-snug text-slate-900 dark:text-pink-100 sm:text-sm'
                }
              >
                {'“'}
                {P.text || '把喜欢的歌留在这里，等某个相似的夜晚再次遇见。'}
                {'”'}
              </p>
              <span
                className={
                  'flex items-center justify-between border-t border-dashed border-pink-100 pt-1 text-[11px] font-bold text-slate-500 dark:border-pink-900/40 dark:text-slate-400'
                }
              >
                <i className={'not-italic'}>{P.topic || '生活收藏'}</i>
                <small className={'font-mono text-rose-400'}>{P.likes || '此刻'}</small>
              </span>
            </div>
          </aside>
        </div>
      </section>
      <section
        className={
          'relative space-y-6 rounded-[28px_16px_24px_18px] border-2 border-slate-800 bg-white/90 p-6 shadow-[6px_6px_0px_#f472b6] dark:border-pink-300/80 dark:bg-slate-900/90 dark:shadow-[6px_6px_0px_#9d174d] sm:p-8'
        }
      >
        <Tape className={'-top-3 left-12 h-5 w-24 bg-pink-300/90 dark:bg-pink-600/80'} />
        <header
          className={
            'flex flex-col justify-between gap-3 border-b-2 border-dashed border-pink-100 pb-4 dark:border-pink-900/40 sm:flex-row sm:items-center'
          }
        >
          <span className={'flex items-center gap-3'}>
            <i
              className={
                'rounded-2xl border-2 border-slate-800 bg-rose-500 p-2 text-white shadow-[2px_2px_0px_#000]'
              }
            >
              <CalendarDaysIcon className={'h-5 w-5'} />
            </i>
            <span>
              <h2
                className={
                  'flex items-center gap-2 font-serif text-xl font-black text-slate-900 dark:text-pink-100'
                }
              >
                {Qm[c]}
                {'生活日历'}
                <DynamicElement className={'h-5 w-5 text-pink-400'} />
              </h2>
              <small
                className={'font-mono text-xs font-extrabold text-slate-500 dark:text-slate-400'}
              >
                {O}
                {' 天有记录 · '}
                {B}
                {' 处足迹'}
              </small>
            </span>
          </span>
          <span
            className={
              'flex items-center gap-2 font-mono text-xs font-bold text-slate-600 dark:text-slate-300'
            }
          >
            <i className={'h-2.5 w-2.5 rounded-full bg-sky-500'} />
            {'当前选中: '}
            {String(c + 1).padStart(2, '0')}
            {'月'}
            {String(x).padStart(2, '0')}
            {'日'}
          </span>
        </header>
        <div
          className={
            'grid grid-cols-7 gap-2 text-center font-mono text-xs font-black text-slate-600 dark:text-slate-300 sm:gap-3'
          }
        >
          {['一', '二', '三', '四', '五', '六', '日'].map((L) => (
            <span
              key={L}
              className={
                'rounded-xl border border-pink-100 bg-pink-50/60 py-1 dark:border-slate-700 dark:bg-slate-800/60'
              }
            >
              {L}
            </span>
          ))}
        </div>
        <div className={'grid grid-cols-7 gap-2 sm:gap-3'}>
          {Array.from(
            {
              length: d,
            },
            (L, ee) => ee + 1,
          ).map((L, ee) => {
            const re = _.get(L);
            const pe = !!(re && re.posts + re.moments + re.photos + re.footprints);
            const ne = x === L;
            return (
              <button
                key={L}
                type={'button'}
                onClick={() => g(L)}
                style={
                  ee === 0
                    ? {
                        gridColumnStart: f + 1,
                      }
                    : void 0
                }
                className={`relative flex h-11 cursor-pointer flex-col items-center justify-center rounded-2xl border-2 font-mono text-xs font-black transition-all sm:h-12 sm:text-sm ${ne ? 'z-10 scale-105 border-sky-500 bg-sky-100 text-sky-900 shadow-[2px_2px_0px_#0284c7] dark:bg-sky-950 dark:text-sky-200' : pe ? 'border-rose-300 bg-rose-50 text-rose-900 hover:border-rose-400 dark:border-pink-800 dark:bg-slate-800 dark:text-pink-200' : 'border-slate-200 bg-white/80 text-slate-700 hover:border-rose-300 hover:bg-rose-50/50 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-300'}`}
              >
                {String(L).padStart(2, '0')}
                {pe ? (
                  <i className={'absolute bottom-1 h-1.5 w-1.5 rounded-full bg-rose-500'} />
                ) : null}
              </button>
            );
          })}
        </div>
        {M ? (
          <div
            className={
              'flex items-center gap-3 rounded-2xl border-2 border-sky-300 bg-sky-50/80 p-4 shadow-[3px_3px_0px_#0284c7] dark:border-sky-800 dark:bg-slate-800/80'
            }
          >
            <DynamicElement className={'h-5 w-5 shrink-0 text-sky-500'} />
            <p className={'text-xs font-extrabold leading-relaxed text-sky-950 dark:text-sky-100'}>
              <b className={'mr-2 font-mono text-rose-500'}>
                {String(c + 1).padStart(2, '0')}
                {'月'}
                {String(x).padStart(2, '0')}
                {'日日记'}
              </b>
              {M}
            </p>
          </div>
        ) : null}
      </section>
      <div className={'grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12'}>
        <section
          className={
            'relative space-y-5 rounded-[28px_16px_24px_18px] border-2 border-slate-800 bg-white/90 p-6 shadow-[6px_6px_0px_#f472b6] dark:border-pink-300/80 dark:bg-slate-900/90 dark:shadow-[6px_6px_0px_#9d174d] lg:col-span-7'
          }
        >
          <Tape className={'-top-3 left-10 h-5 w-20 bg-amber-200/90 dark:bg-amber-400/80'} />
          <header
            className={
              'flex items-center justify-between border-b-2 border-dashed border-pink-100 pb-3 dark:border-pink-900/40'
            }
          >
            <span className={'flex items-center gap-2'}>
              <TrendingUpIcon className={'h-4 w-4 text-blue-500'} />
              <h2 className={'font-serif text-base font-black text-slate-900 dark:text-pink-100'}>
                {'正在坚持'}
              </h2>
            </span>
            <small className={'font-mono text-xs font-bold text-slate-400'}>
              {'HABIT TRACKER'}
            </small>
          </header>
          <div className={'space-y-4'}>
            {A.map((L) => {
              const ee = Math.min(100, Math.round((L.current / L.target) * 100));
              return (
                <div key={L.name} className={'space-y-1.5'}>
                  <span className={'flex items-center justify-between text-xs font-black'}>
                    <b className={'text-slate-800 dark:text-slate-200'}>{L.name}</b>
                    <span className={'flex items-center gap-3'}>
                      <small className={'font-mono text-slate-500'}>
                        {L.current}
                        {' / '}
                        {L.target}
                        {' 天'}
                      </small>
                      <b className={'w-10 text-right font-mono text-blue-600 dark:text-sky-300'}>
                        {ee}
                        {'%'}
                      </b>
                    </span>
                  </span>
                  <i
                    className={
                      'block h-3 overflow-hidden rounded-full border-2 border-slate-800 bg-slate-100 shadow-inner dark:bg-slate-800'
                    }
                  >
                    <b
                      className={
                        'block h-full bg-gradient-to-r from-sky-400 via-indigo-400 to-rose-400 transition-all'
                      }
                      style={{
                        width: `${ee}%`,
                      }}
                    />
                  </i>
                </div>
              );
            })}
            {A.length ? null : <EmptyState label={'暂无坚持事项'} />}
          </div>
        </section>
        <section
          className={
            'relative flex flex-col justify-between space-y-4 rounded-[28px_16px_24px_18px] border-2 border-slate-800 bg-white/90 p-6 shadow-[6px_6px_0px_#f472b6] dark:border-pink-300/80 dark:bg-slate-900/90 dark:shadow-[6px_6px_0px_#9d174d] lg:col-span-5'
          }
        >
          <Oa className={'absolute -top-3 right-8 h-8 w-5 rotate-12 text-rose-400'} />
          <header
            className={
              'flex items-center justify-between border-b-2 border-dashed border-pink-100 pb-3 dark:border-pink-900/40'
            }
          >
            <span className={'flex items-center gap-2'}>
              <Clock3Icon className={'h-4 w-4 text-rose-500'} />
              <h2 className={'font-serif text-base font-black text-slate-900 dark:text-pink-100'}>
                {'正在发生'}
              </h2>
            </span>
            <small className={'font-mono text-[10px] font-bold text-slate-400'}>
              {'本月 · 此刻清单'}
            </small>
          </header>
          <div className={'space-y-3'}>
            {j.map((L, ee) => {
              const DynamicElement = Tv[L.icon] || ActivityIcon;
              const pe = [
                'bg-blue-100 text-blue-700',
                'bg-pink-100 text-pink-700',
                'bg-purple-100 text-purple-700',
              ];
              return (
                <div
                  key={`${L.label}-${L.content}`}
                  className={
                    'flex items-center gap-3 rounded-2xl border-2 border-slate-800 bg-slate-100/90 p-3 shadow-[2px_2px_0px_#000] dark:bg-slate-800/90'
                  }
                >
                  <i className={`rounded-xl border border-slate-800 p-2 ${pe[ee % pe.length]}`}>
                    <DynamicElement className={'h-4 w-4'} />
                  </i>
                  <span className={'flex-1'}>
                    <small className={'block font-mono text-[10px] font-black text-slate-400'}>
                      {L.label}
                    </small>
                    <strong
                      className={'font-serif text-xs font-black text-slate-900 dark:text-pink-100'}
                    >
                      {L.content}
                    </strong>
                  </span>
                </div>
              );
            })}
            {j.length ? null : <EmptyState label={'暂无正在发生'} />}
          </div>
        </section>
      </div>
      <div className={'grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12'}>
        <section
          className={
            'relative flex flex-col justify-between space-y-4 overflow-hidden rounded-[28px_16px_24px_18px] border-2 border-slate-800 bg-white/90 p-6 shadow-[6px_6px_0px_#f472b6] dark:border-pink-300/80 dark:bg-slate-900/90 dark:shadow-[6px_6px_0px_#9d174d] lg:col-span-8'
          }
        >
          <Tape className={'-top-3 left-10 h-5 w-24 bg-pink-300/90 dark:bg-pink-600/80'} />
          <header
            className={
              'flex items-center justify-between border-b-2 border-dashed border-pink-100 pb-3 dark:border-pink-900/40'
            }
          >
            <span className={'flex items-center gap-2'}>
              <MapPinIcon className={'h-4 w-4 text-rose-500'} />
              <h2 className={'font-serif text-base font-black text-slate-900 dark:text-pink-100'}>
                {'生活足迹'}
              </h2>
            </span>
            <small className={'font-mono text-xs font-black text-slate-500 dark:text-slate-400'}>
              {footprintState.status === 'ready'
                ? ['已记录 ', ud.length, ' 个地方']
                : footprintState.status === 'loading'
                  ? '正在读取足迹'
                  : '足迹暂不可用'}
            </small>
          </header>
          <div
            className={
              'relative h-80 w-full overflow-hidden rounded-2xl border-2 border-slate-800 bg-emerald-50 shadow-inner dark:bg-slate-950 sm:h-96'
            }
          >
            <_DynamicElement3 className={'block h-full w-full border-0'} state={footprintState} />
          </div>
          <p
            className={
              'rounded-2xl bg-pink-50/50 p-3 text-xs italic text-slate-600 dark:bg-slate-800/40 dark:text-slate-300'
            }
          >
            {'“每一处足迹都充满了故事，那是对人生的思考和无限的风光。”'}
          </p>
        </section>
        <section
          className={
            'life-anniversary-panel relative flex flex-col space-y-4 rounded-[28px_16px_24px_18px] border-2 border-slate-800 bg-white/90 p-6 shadow-[6px_6px_0px_#f472b6] dark:border-pink-300/80 dark:bg-slate-900/90 dark:shadow-[6px_6px_0px_#9d174d] lg:col-span-4'
          }
        >
          <Oa className={'absolute -top-3 right-8 h-8 w-5 text-rose-400'} />
          <header
            className={
              'flex items-center justify-between border-b-2 border-dashed border-pink-100 pb-3 dark:border-pink-900/40'
            }
          >
            <span className={'flex items-center gap-2'}>
              <AwardIcon className={'h-4 w-4 text-amber-500'} />
              <h2 className={'font-serif text-base font-black text-slate-900 dark:text-pink-100'}>
                {'值得纪念'}
              </h2>
            </span>
            <small className={'font-mono text-[10px] font-bold text-slate-400'}>
              {'向下查看更多'}
            </small>
          </header>
          <div className={'life-anniversary-list max-h-[420px] space-y-3 overflow-y-auto pr-1'}>
            {S.map((L) => (
              <article
                key={`${L.title}-${L.date}`}
                className={
                  'space-y-1 rounded-2xl border-2 border-slate-800 bg-white p-3.5 shadow-[2.5px_2.5px_0px_#000] transition-transform hover:translate-x-0.5 dark:bg-slate-800/90'
                }
              >
                <span className={'flex items-center justify-between'}>
                  <b className={'font-mono text-xs font-black text-indigo-600 dark:text-sky-300'}>
                    {L.marker || Uv(L.date, r)}
                  </b>
                  <time className={'font-mono text-[10px] font-bold text-slate-400'}>
                    {Lv(L.date)}
                  </time>
                </span>
                <h3
                  className={'font-serif text-sm font-extrabold text-slate-900 dark:text-pink-100'}
                >
                  {L.title}
                </h3>
              </article>
            ))}
            {S.length ? null : <EmptyState label={'暂无纪念事项'} />}
          </div>
        </section>
      </div>
      <section
        className={
          'relative space-y-6 rounded-[28px_16px_24px_18px] border-2 border-slate-800 bg-white/90 p-6 shadow-[6px_6px_0px_#f472b6] dark:border-pink-300/80 dark:bg-slate-900/90 dark:shadow-[6px_6px_0px_#9d174d] sm:p-8'
        }
      >
        <Tape className={'-top-3 left-12 h-5 w-24 bg-pink-300/90 dark:bg-pink-600/80'} />
        <header
          className={
            'flex items-center gap-3 border-b-2 border-dashed border-pink-100 pb-4 dark:border-pink-900/40'
          }
        >
          <i
            className={
              'rounded-2xl border-2 border-slate-800 bg-rose-500 p-2 text-white shadow-[2px_2px_0px_#000]'
            }
          >
            <HeartIcon className={'h-5 w-5 fill-current'} />
          </i>
          <span>
            <h2
              className={
                'flex items-center gap-2 font-serif text-xl font-black text-slate-900 dark:text-pink-100'
              }
            >
              {'生活心愿'}
              <DynamicElement className={'h-5 w-5 text-pink-400'} />
            </h2>
            <small
              className={'font-mono text-xs font-extrabold text-slate-500 dark:text-slate-400'}
            >
              {'沉下心去完成的小事'}
            </small>
          </span>
        </header>
        <div className={'grid grid-cols-1 gap-3 md:grid-cols-2'}>
          {T.map((L) => (
            <article
              key={L.title}
              className={`flex items-center gap-3 rounded-2xl border-2 border-slate-800 p-4 shadow-[2px_2px_0px_#000] ${L.completed ? 'bg-emerald-50 dark:bg-emerald-950/30' : 'bg-pink-50/60 dark:bg-slate-800/70'}`}
            >
              <i
                className={`grid h-6 w-6 shrink-0 place-items-center rounded-full border-2 border-slate-800 ${L.completed ? 'bg-emerald-500 text-white' : 'bg-white dark:bg-slate-900'}`}
              >
                {L.completed ? <CircleCheckIcon className={'h-3.5 w-3.5'} /> : null}
              </i>
              <span className={'min-w-0 flex-1'}>
                <strong
                  className={'block truncate font-serif text-sm text-slate-900 dark:text-pink-100'}
                >
                  {L.title}
                </strong>
                <small className={'block truncate text-[11px] text-slate-500'}>
                  {L.description}
                </small>
                <i
                  className={
                    'mt-2 block h-1.5 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700'
                  }
                >
                  <b
                    className={
                      'block h-full rounded-full bg-gradient-to-r from-rose-400 to-pink-500'
                    }
                    style={{
                      width: `${L.progress}%`,
                    }}
                  />
                </i>
              </span>
              <b className={'shrink-0 font-mono text-xs text-rose-500'}>
                {L.completed ? L.completionText : `${L.progress}%`}
              </b>
            </article>
          ))}
          {T.length ? null : (
            <div className={'md:col-span-2'}>
              <EmptyState label={'暂无生活心愿'} />
            </div>
          )}
        </div>
      </section>
    </section>
  );
}
const qv = [
  '一月',
  '二月',
  '三月',
  '四月',
  '五月',
  '六月',
  '七月',
  '八月',
  '九月',
  '十月',
  '十一月',
  '十二月',
];
const Vv = [
  {
    id: 'preview-1',
    author: 'Wangxinyang',
    content: '晚风吹起旧窗帘时，忽然想起小时候坐在凉席上等一场雨。',
    releaseTime: '2026-07-15T21:18:00+08:00',
    tags: ['日常'],
    media: [],
    commentCount: 2,
  },
  {
    id: 'preview-2',
    author: 'Wangxinyang',
    content: '路边小店的冰汽水，和树影一起晃了很久。',
    releaseTime: '2026-07-12T18:06:00+08:00',
    tags: ['盛夏'],
    media: [
      {
        type: 'PHOTO',
        url: placeholderImages[2],
      },
    ],
    commentCount: 4,
  },
];
const $v = (n) => {
  const r = new Date(n);
  return Number.isNaN(r.getTime()) ? null : r;
};
function Yv({ moment: moment }) {
  const [r, u] = React.useState(!1);
  const c = React.useRef(null);
  const commentPanelId = React.useId();
  React.useEffect(() => {
    if (!r || !isHalo || !c.current) return;
    return mountMomentComments(c.current, moment);
  }, [moment.id, r]);
  return (
    <React.Fragment>
      <footer
        className={
          'flex items-center justify-between border-t border-dashed border-pink-100 pt-3 text-xs dark:border-pink-900/60'
        }
      >
        <button
          type={'button'}
          onClick={() => u((f) => !f)}
          className={'moment-comment-toggle'}
          aria-expanded={r}
          aria-controls={commentPanelId}
          aria-label={r ? '收起评论' : '展开评论'}
        >
          <MessageCircleIcon className={'h-4 w-4'} />
          <span>{moment.commentCount}</span>
        </button>
        {moment.author ? (
          <span className={'flex items-center gap-2'}>
            {moment.avatar ? (
              <img
                src={moment.avatar}
                alt={''}
                className={'h-5 w-5 rounded-full border border-slate-800 object-cover'}
              />
            ) : null}
            <strong className={'font-mono text-xs text-slate-700 dark:text-pink-200'}>
              {moment.author}
            </strong>
          </span>
        ) : null}
      </footer>
      <div
        ref={c}
        id={commentPanelId}
        className={
          r
            ? 'mt-4 rounded-2xl border border-slate-800 bg-pink-50/60 p-3 dark:bg-slate-800/50'
            : 'hidden'
        }
      />
    </React.Fragment>
  );
}
const SerenityMomentFeed = createMomentFeed(React, jsxRuntime);
function MomentsPage({ runtime: runtime }) {
  const u = themeConfig?.momentsPage;
  const c = isHalo ? moments : Vv;
  const d = React.useMemo(
    () =>
      c
        .flatMap((A) => {
          const j = $v(A.releaseTime);
          return j
            ? [
                {
                  moment: A,
                  date: j,
                },
              ]
            : [];
        })
        .sort((A, j) => j.date.getTime() - A.date.getTime()),
    [c],
  );
  const f = d[0]?.date.getFullYear() ?? new Date().getFullYear();
  const [x, g] = React.useState(null);
  const [b, h] = React.useState(null);
  const [N, v] = React.useState(null);
  const _ = d.filter(({ date: date }) => date.getFullYear() === f);
  const O = Array.from(
    {
      length: 12,
    },
    (A, j) => _.filter(({ date: date }) => date.getMonth() === j).length,
  );
  const B = [...new Set(_.flatMap(({ moment: moment }) => moment.tags))].slice(0, 12);
  const k = _.filter(
    ({ moment: moment, date: date }) =>
      (x === null || date.getMonth() === x) && (!b || moment.tags.includes(b)),
  );
  const R = Math.max(1, ...O);
  const C = x ?? _[0]?.date.getMonth() ?? new Date().getMonth();
  return (
    <section className={'writing-center-page moments-space-page space-y-8 animate-fade-in pb-12'}>
      <header
        className={
          'relative overflow-hidden rounded-[28px_16px_24px_18px] border-2 border-slate-800 bg-white/95 p-6 shadow-[6px_6px_0px_#f472b6] backdrop-blur-md dark:border-pink-300/80 dark:bg-slate-900/95 dark:shadow-[6px_6px_0px_#9d174d] sm:p-8'
        }
      >
        <Tape className={'-top-3 left-10 h-6 w-24 bg-pink-300/90 dark:bg-pink-600/80'} />
        <Tape className={'-top-3 right-12 h-5 w-20 bg-amber-200/90 dark:bg-amber-400/80'} />
        <div
          className={
            'relative z-10 flex flex-col justify-between gap-6 md:flex-row md:items-center'
          }
        >
          <div className={'space-y-2'}>
            <div
              className={
                'inline-flex items-center gap-2 rounded-full border border-slate-800 bg-rose-100 px-3 py-1 text-xs font-extrabold text-rose-600 shadow-[1.5px_1.5px_0px_#000] dark:bg-slate-800 dark:text-pink-300'
              }
            >
              <SparklesIcon className={'h-3.5 w-3.5 text-amber-500'} />
              <span>{'日常片刻 · MOMENTS'}</span>
              <span
                className={
                  'rounded-full border border-slate-800 bg-white px-1.5 font-mono text-[10px] font-bold text-slate-800 dark:bg-slate-900 dark:text-pink-200'
                }
              >
                {isHalo ? momentTotal : c.length}
                {' 条'}
              </span>
            </div>
            <h1
              className={
                'flex items-center gap-3 font-serif text-2xl font-extrabold text-slate-900 dark:text-pink-100 sm:text-3xl'
              }
            >
              <span>{u?.title?.trim() || '片刻'}</span>
              <DynamicElement className={'h-7 w-7 animate-spin-slow text-pink-400'} />
            </h1>
            <p className={'max-w-xl text-xs italic text-slate-600 dark:text-slate-300 sm:text-sm'}>
              {u?.description?.trim() || '一些没有写成长文的心情，后来成了记忆最清晰的部分。'}
            </p>
          </div>
          <span
            className={
              'flex items-center gap-2 rounded-full border-2 border-slate-800 bg-pink-100/90 p-1.5 shadow-[2px_2px_0px_#000] dark:bg-slate-800'
            }
          >
            <b
              className={
                'flex items-center gap-2 rounded-full border border-slate-800 bg-rose-500 px-4 py-2 text-xs font-black text-white shadow-[1.5px_1.5px_0px_#000]'
              }
            >
              <SparklesIcon className={'h-4 w-4 text-amber-200'} />
              {'片刻'}
              <small className={'rounded-full bg-white/30 px-2 py-0.5 font-mono text-[10px]'}>
                {String(c.length).padStart(2, '0')}
              </small>
            </b>
          </span>
        </div>
      </header>
      {x !== null || b ? (
        <div
          className={
            'flex items-center justify-between rounded-2xl border-2 border-slate-800 bg-pink-100/80 p-3 text-xs font-bold dark:bg-slate-800/80'
          }
        >
          <span className={'flex items-center gap-2 text-rose-700 dark:text-pink-300'}>
            {'当前筛选：'}
            {x !== null ? (
              <b className={'rounded-lg bg-rose-500 px-2 py-0.5 font-mono text-white'}>
                {f}
                {'-'}
                {String(x + 1).padStart(2, '0')}
                {'月'}
              </b>
            ) : null}
            {b ? (
              <b className={'rounded-lg bg-indigo-500 px-2 py-0.5 text-white'}>
                {'#'}
                {b}
              </b>
            ) : null}
          </span>
          <button
            type={'button'}
            onClick={() => {
              g(null);
              h(null);
            }}
            className={'cursor-pointer underline'}
          >
            {'清除筛选'}
          </button>
        </div>
      ) : null}
      <div className={'grid grid-cols-1 items-start gap-8 lg:grid-cols-12'}>
        <SerenityMomentFeed
          items={k}
          year={f}
          listing={isHalo ? haloBootstrap?.moments : null}
          filterKey={JSON.stringify([x, b])}
          renderMoment={({ moment: moment, date: date }) => (
            <article key={moment.id} className={'group relative'}>
              <span className={'timeline-paw-node moments-paw-marker'} aria-hidden={'true'}>
                <Jt className={'timeline-paw-icon'} />
              </span>
              <time
                className={
                  'mb-2 flex items-center gap-2 font-mono text-xs font-extrabold text-slate-400'
                }
              >
                <strong className={'text-slate-800 dark:text-pink-200'}>
                  {String(date.getMonth() + 1).padStart(2, '0')}
                  {'月'}
                  {String(date.getDate()).padStart(2, '0')}
                  {'日'}
                </strong>
                <span className={'text-[10px]'}>
                  {String(date.getHours()).padStart(2, '0')}
                  {':'}
                  {String(date.getMinutes()).padStart(2, '0')}
                </span>
              </time>
              <div
                className={
                  'space-y-3 rounded-[22px_14px_20px_16px] border-2 border-slate-800 bg-white/95 p-4 shadow-[4px_4px_0px_#f472b6] transition-all hover:shadow-[6px_6px_0px_#f472b6] dark:border-pink-300/80 dark:bg-slate-900/95 dark:shadow-[4px_4px_0px_#9d174d] sm:p-5'
                }
              >
                <header className={'flex items-center justify-between'}>
                  <span
                    className={
                      'rounded-full border border-slate-800 bg-pink-100 px-2.5 py-0.5 text-[11px] font-black text-rose-600 shadow-[1px_1px_0px_#000] dark:bg-slate-800 dark:text-pink-300'
                    }
                  >
                    {moment.tags[0] ? `#${moment.tags[0]}` : '片刻'}
                  </span>
                  <small className={'font-mono text-[11px] text-slate-400'}>
                    {date.getFullYear()}
                  </small>
                </header>
                <p className={'moment-content-text'}>{moment.content}</p>
                {moment.media.length ? (
                  <div className={'grid grid-cols-2 gap-2 sm:grid-cols-3 xl:grid-cols-4'}>
                    {moment.media.map((S, T) =>
                      S.type === 'PHOTO' ? (
                        <button
                          key={`${S.url}-${T}`}
                          type={'button'}
                          onClick={() =>
                            openGalleryImage({
                              url: S.url,
                              title: '\u7247\u523b\u56fe\u7247',
                            })
                          }
                          className={
                            'moment-photo-button group/image relative aspect-[4/3] cursor-zoom-in overflow-hidden rounded-lg border-2 border-slate-800 shadow-[2px_2px_0px_#000]'
                          }
                        >
                          <SerenityGalleryThumbnail
                            src={S.url}
                            alt={'片刻图片'}
                            loading={'eager'}
                            decoding={'async'}
                            width={800}
                            height={600}
                            className={'h-full w-full object-cover'}
                          />
                          <span
                            className={
                              'absolute inset-0 grid place-items-center bg-black/30 opacity-0 transition-opacity group-hover/image:opacity-100'
                            }
                          >
                            <ZoomInIcon className={'h-4 w-4 text-white'} />
                          </span>
                        </button>
                      ) : S.type === 'VIDEO' ? (
                        <video
                          key={`${S.url}-${T}`}
                          src={S.url}
                          controls={!0}
                          preload={'none'}
                          className={
                            'aspect-[4/3] w-full rounded-lg border-2 border-slate-800 object-cover'
                          }
                        />
                      ) : (
                        <audio
                          key={`${S.url}-${T}`}
                          src={S.url}
                          controls={!0}
                          preload={'none'}
                          className={'w-full'}
                        />
                      ),
                    )}
                  </div>
                ) : null}
                <Yv moment={moment} />
              </div>
            </article>
          )}
        />
        <aside className={'space-y-6 lg:col-span-4 xl:col-span-3'}>
          <section
            className={
              'relative space-y-4 rounded-[24px_16px_20px_16px] border-2 border-slate-800 bg-white/95 p-5 shadow-[4px_4px_0px_#f472b6] dark:border-pink-300/80 dark:bg-slate-900/95 dark:shadow-[4px_4px_0px_#9d174d]'
            }
          >
            <Tape className={'-top-3 right-6 h-4 w-20 bg-pink-300/90'} />
            <header
              className={
                'flex items-center justify-between border-b-2 border-dashed border-pink-200 pb-3 dark:border-pink-900/60'
              }
            >
              <span className={'flex items-center gap-2'}>
                <CalendarDaysIcon className={'h-4 w-4 text-rose-500'} />
                <h2 className={'font-serif text-sm font-black text-slate-900 dark:text-pink-100'}>
                  {'片刻年轮'}
                </h2>
              </span>
              <time
                className={
                  'rounded-md border border-slate-800 bg-pink-100 px-2 py-0.5 font-mono text-xs font-black text-rose-700 dark:bg-slate-800 dark:text-pink-300'
                }
              >
                {f}
              </time>
            </header>
            <div
              className={
                'moments-year-months custom-scrollbar space-y-1.5 overflow-y-auto pr-1 font-mono text-xs'
              }
            >
              {Array.from(
                {
                  length: 12,
                },
                (A, j) => 11 - j,
              ).map((A) => (
                <button
                  key={A}
                  type={'button'}
                  onClick={() => g(x === A ? null : A)}
                  className={`flex w-full cursor-pointer items-center justify-between rounded-xl border p-2 transition-all ${x === A ? 'border-slate-800 bg-rose-500 text-white shadow-[1.5px_1.5px_0px_#000]' : 'border-transparent bg-pink-50/50 text-slate-700 hover:border-slate-800 hover:bg-pink-100 dark:bg-slate-800/50 dark:text-slate-300'}`}
                >
                  <span className={'flex items-center gap-2'}>
                    <b className={x === A ? 'text-white' : 'w-5 text-center text-rose-500'}>
                      {String(A + 1).padStart(2, '0')}
                    </b>
                    <strong className={'font-sans'}>{qv[A]}</strong>
                  </span>
                  <span className={'flex items-center gap-2'}>
                    <small className={'text-[10px] opacity-70'}>
                      {O[A] ? '记录片刻' : '等待书写'}
                    </small>
                    <b>{O[A]}</b>
                  </span>
                </button>
              ))}
            </div>
          </section>
          <section
            className={
              'space-y-3 rounded-[24px_16px_20px_16px] border-2 border-slate-800 bg-white/95 p-5 shadow-[4px_4px_0px_#f472b6] dark:border-pink-300/80 dark:bg-slate-900/95 dark:shadow-[4px_4px_0px_#9d174d]'
            }
          >
            <header
              className={
                'flex items-center gap-2 border-b-2 border-dashed border-pink-200 pb-2 dark:border-pink-900/60'
              }
            >
              <TagIcon className={'h-4 w-4 text-amber-500'} />
              <h2 className={'font-serif text-sm font-black text-slate-900 dark:text-pink-100'}>
                {'此刻关键词'}
              </h2>
            </header>
            <div className={'flex flex-wrap gap-2'}>
              {B.length ? (
                B.map((A) => (
                  <button
                    key={A}
                    type={'button'}
                    onClick={() => h(b === A ? null : A)}
                    className={`cursor-pointer rounded-xl border border-slate-800 px-2.5 py-1 text-xs font-bold transition-all hover:scale-105 ${b === A ? 'bg-rose-500 text-white shadow-[1.5px_1.5px_0px_#000]' : 'bg-pink-100/80 text-rose-700 dark:bg-slate-800 dark:text-pink-300'}`}
                  >
                    {'#'}
                    {A}
                  </button>
                ))
              ) : (
                <span className={'text-xs text-slate-400'}>{'#等待记录'}</span>
              )}
            </div>
          </section>
          <section
            className={
              'space-y-3 rounded-[24px_16px_20px_16px] border-2 border-slate-800 bg-white/95 p-5 shadow-[4px_4px_0px_#f472b6] dark:border-pink-300/80 dark:bg-slate-900/95 dark:shadow-[4px_4px_0px_#9d174d]'
            }
          >
            <header
              className={
                'flex items-center justify-between border-b-2 border-dashed border-pink-200 pb-2'
              }
            >
              <h2 className={'font-serif text-sm font-black'}>{'本月节奏'}</h2>
              <span className={'font-mono text-xs font-bold text-rose-500'}>{f}</span>
            </header>
            <div
              className={
                'space-y-2 rounded-2xl border border-slate-800 bg-pink-50/80 p-3 text-xs dark:bg-slate-800/80'
              }
            >
              <p className={'font-black'}>
                {'已书写 '}
                {O[C]}
                {' 条片刻'}
              </p>
              <i
                className={'block h-2 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700'}
              >
                <b
                  className={'block h-full bg-gradient-to-r from-rose-400 to-indigo-400'}
                  style={{
                    width: `${(O[C] / R) * 100}%`,
                  }}
                />
              </i>
              <p className={'text-[11px] leading-relaxed text-slate-600 dark:text-slate-300'}>
                {'保持感受力的每一天，即便只是微小的触动，也值得被好好保留下来。'}
              </p>
            </div>
          </section>
        </aside>
      </div>
    </section>
  );
}
const Km = [
  {
    id: 'daily',
    name: '日常',
    photos: placeholderImages.slice(0, 4).map((n, r) => ({
      id: `preview-${r}`,
      url: n,
      title: ['盛夏树影', '窗边阅读', '海岸日落', '城市夜色'][r],
      groupId: 'daily',
      groupName: '日常',
      createdAt: `2026-0${7 - r}-12T08:00:00+08:00`,
    })),
  },
];
const Jm = (n) => {
  const r = n ? new Date(n) : null;
  return r && !Number.isNaN(r.getTime())
    ? `${r.getFullYear()}-${String(r.getMonth() + 1).padStart(2, '0')}-${String(r.getDate()).padStart(2, '0')}`
    : '未标注时间';
};
const SerenityGalleryThumbnail = createGalleryThumbnail(React, jsxRuntime);
const SerenityGalleryCard = React.memo(function SerenityGalleryCard({
  photo: photo,
  index: index,
  openPhoto,
}) {
  return (
    <figure
      onClick={() => openPhoto(photo)}
      tabIndex={0}
      role={'button'}
      aria-label={photo.title || '\u67e5\u770b\u5927\u56fe'}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          openPhoto(photo);
        }
      }}
      className={
        'group relative cursor-zoom-in space-y-3 rounded-[24px_14px_20px_16px] border-2 border-slate-800 bg-white/95 p-4 shadow-[5px_5px_0px_#000] gallery-photo-card hover:-translate-y-1 hover:shadow-[7px_7px_0px_#f472b6] dark:border-pink-300/80 dark:bg-slate-900/95 dark:shadow-[5px_5px_0px_#9d174d]'
      }
    >
      <Tape
        className={`-top-2 left-6 h-4 w-16 ${index % 3 === 0 ? 'bg-pink-300' : index % 3 === 1 ? 'bg-sky-300' : 'bg-amber-200'}`}
      />
      <div
        className={
          'relative aspect-[4/3] overflow-hidden rounded-2xl border-2 border-slate-800 bg-slate-100 shadow-[2px_2px_0px_#000]'
        }
      >
        <SerenityGalleryThumbnail
          src={photo.url}
          alt={photo.title}
          loading={'eager'}
          decoding={'async'}
          fetchPriority={'low'}
          width={800}
          height={600}
          className={
            'h-full w-full object-cover transition-transform duration-500 group-hover:scale-105'
          }
        />
        <span
          className={
            'absolute inset-0 grid place-items-center bg-black/25 opacity-0 transition-opacity group-hover:opacity-100'
          }
        >
          <b
            className={
              'flex items-center gap-1.5 rounded-full border border-white/30 bg-black/70 px-3 py-1 text-xs text-white '
            }
          >
            <ZoomInIcon className={'h-3.5 w-3.5'} />
            {'查看大图'}
          </b>
        </span>
      </div>
      <figcaption className={'space-y-2'}>
        <span className={'flex items-center justify-between gap-3'}>
          <h2
            className={'truncate font-serif text-base font-black text-slate-900 dark:text-pink-100'}
          >
            {photo.title || '未命名影像'}
          </h2>
          <small
            className={
              'shrink-0 rounded-full border border-slate-800 bg-pink-100 px-2 py-0.5 text-[10px] font-black text-rose-600 dark:bg-slate-800 dark:text-pink-300'
            }
          >
            {photo.groupName}
          </small>
        </span>
        <span
          className={
            'flex items-center justify-between border-t border-dashed border-pink-100 pt-2 font-mono text-[10px] font-bold text-slate-400'
          }
        >
          <i className={'flex items-center gap-1 not-italic'}>
            <MapPinIcon className={'h-3 w-3 text-rose-400'} />
            {photo.groupName}
          </i>
          <time>{Jm(photo.createdAt)}</time>
        </span>
      </figcaption>
    </figure>
  );
});
const SerenityGalleryGrid = createGalleryGrid(React, jsxRuntime);
const usePhotoDirectory = createUsePhotoDirectory(React);
const useGroupedPhotos = createUseGroupedPhotos(React);
function GalleryPage({ runtime: runtime }) {
  const u = themeConfig?.galleryPage;
  const directory = usePhotoDirectory(isHalo && !!haloBootstrap?.photoPage);
  const c = isHalo ? photoGroups : Km;
  const selectedGroup = isHalo ? haloBootstrap?.selectedPhotoGroup || 'all' : 'all';
  const grouped = useGroupedPhotos(
    directory,
    haloBootstrap?.photoPage,
    isHalo && selectedGroup === 'all',
  );
  const orderedPage = grouped.data || haloBootstrap?.photoPage;
  const sourcePhotos = React.useMemo(
    () =>
      isHalo
        ? grouped.data
          ? normalizeCollections({ photoPage: grouped.data }).photos
          : photos
        : Km.flatMap((v) => v.photos),
    [grouped.data, photos],
  );
  const d = React.useMemo(
    () =>
      sourcePhotos.map((photo) => {
        const group = directory?.find((group) => group.id === photo.groupId);
        return group ? { ...photo, groupName: group.name } : photo;
      }),
    [sourcePhotos, directory],
  );
  const photoTotal = isHalo
    ? directory
      ? directory.reduce((sum, group) => sum + group.count, 0)
      : Number(haloBootstrap?.photoPage?.total ?? d.length)
    : d.length;
  const [localGroup, x] = React.useState('all');
  const f = isHalo ? haloBootstrap?.selectedPhotoGroup || 'all' : localGroup;
  const h = isHalo || f === 'all' ? d : d.filter((v) => v.groupId === f);
  const N = [
    { id: 'all', name: '全部', count: photoTotal },
    ...(directory || c.map((v) => ({ id: v.id, name: v.name, count: v.photos.length }))),
  ];
  return (
    <section className={'writing-center-page gallery-space-page space-y-8 pb-12'}>
      <header
        className={
          'relative overflow-hidden rounded-[28px_16px_24px_18px] border-2 border-slate-800 bg-white/95 p-6 shadow-[6px_6px_0px_#f472b6]  dark:border-pink-300/80 dark:bg-slate-900/95 dark:shadow-[6px_6px_0px_#9d174d] sm:p-8'
        }
      >
        <Tape className={'-top-3 left-10 h-6 w-24 bg-pink-300/90 dark:bg-pink-600/80'} />
        <Tape className={'-top-3 right-12 h-5 w-20 bg-amber-200/90 dark:bg-amber-400/80'} />
        <div
          className={
            'relative z-10 flex flex-col justify-between gap-6 md:flex-row md:items-center'
          }
        >
          <div className={'space-y-2'}>
            <div
              className={
                'inline-flex items-center gap-2 rounded-full border border-slate-800 bg-rose-100 px-3 py-1 text-xs font-extrabold text-rose-600 shadow-[1.5px_1.5px_0px_#000] dark:bg-slate-800 dark:text-pink-300'
              }
            >
              <CameraIcon className={'h-3.5 w-3.5 text-sky-500'} />
              <span>{'影音与相册 · GALLERY'}</span>
              <span
                className={
                  'rounded-full border border-slate-800 bg-white px-1.5 font-mono text-[10px] font-bold text-slate-800 dark:bg-slate-900 dark:text-pink-200'
                }
              >
                {photoTotal}
                {' 张'}
              </span>
            </div>
            <h1
              className={
                'flex items-center gap-3 font-serif text-2xl font-extrabold text-slate-900 dark:text-pink-100 sm:text-3xl'
              }
            >
              <span>{u?.title?.trim() || '相册'}</span>
              <DynamicElement className={'h-7 w-7 animate-spin-slow text-pink-400'} />
            </h1>
            <p className={'max-w-xl text-xs italic text-slate-600 dark:text-slate-300 sm:text-sm'}>
              {u?.description?.trim() || '定格光影与四季风光，记录眼中看到的柔软世界。'}
            </p>
          </div>
          <span
            className={
              'flex items-center gap-2 rounded-full border-2 border-slate-800 bg-pink-100/90 p-1.5 shadow-[2px_2px_0px_#000] dark:bg-slate-800'
            }
          >
            <b
              className={
                'flex items-center gap-2 rounded-full border border-slate-800 bg-rose-500 px-4 py-2 text-xs font-black text-white shadow-[1.5px_1.5px_0px_#000]'
              }
            >
              <CameraIcon className={'h-4 w-4'} />
              {'相册'}
              <small className={'rounded-full bg-white/30 px-2 py-0.5 font-mono text-[10px]'}>
                {String(photoTotal).padStart(2, '0')}
              </small>
            </b>
          </span>
        </div>
      </header>
      <div className={'links-directory-layout items-start gap-6'}>
        <aside
          className={
            'links-filter-panel relative space-y-4 overflow-hidden rounded-[24px_16px_20px_16px] border-2 border-slate-800 bg-white/95 p-4 shadow-[5px_5px_0px_#f472b6]  dark:border-pink-300/80 dark:bg-slate-900/95 dark:shadow-[5px_5px_0px_#9d174d]'
          }
        >
          <Tape className={'-top-2 left-6 h-4 w-16 bg-pink-300/90 dark:bg-pink-600'} />
          <header
            className={
              'flex items-center justify-between border-b-2 border-dashed border-pink-200 pb-3 dark:border-pink-900/60'
            }
          >
            <h3
              className={
                'flex items-center gap-2 font-serif text-sm font-black text-slate-800 dark:text-pink-100'
              }
            >
              <CompassIcon className={'h-4 w-4 text-rose-500'} />
              {'浏览分类'}
            </h3>
            <span
              className={
                'rounded-full border border-pink-200 bg-pink-100 px-2 py-0.5 font-mono text-[10px] font-bold text-rose-600 dark:bg-slate-800 dark:text-pink-300'
              }
            >
              {'影像目录'}
            </span>
          </header>
          <div className={'relative space-y-3 py-2'}>
            <span
              className={
                'absolute bottom-2 left-3 top-2 w-0.5 -translate-x-1/2 rounded-full bg-gradient-to-b from-rose-300 via-pink-400 to-rose-300 dark:from-rose-800 dark:via-pink-600 dark:to-rose-800'
              }
            />
            {N.map((v) => {
              const _ = f === v.id;
              return (
                <div key={v.id} className={'group relative pl-8'}>
                  <span
                    className={`absolute left-3 top-1/2 z-10 grid h-6 w-6 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-2 transition-all ${_ ? 'scale-110 border-slate-800 bg-rose-500 text-white shadow-[1.5px_1.5px_0px_#000]' : 'border-slate-600 bg-white text-rose-400 group-hover:border-rose-500 group-hover:bg-pink-50 dark:bg-slate-800 dark:text-pink-300'}`}
                  >
                    <Jt className={'h-3.5 w-3.5'} />
                  </span>
                  <a
                    href={isHalo ? galleryGroupUrl(v.id) : '#'}
                    aria-current={_ ? 'true' : undefined}
                    onClick={
                      isHalo
                        ? undefined
                        : (event) => {
                            event.preventDefault();
                            x(v.id);
                          }
                    }
                    className={`flex w-full cursor-pointer items-center justify-between gap-2 rounded-xl border px-3 py-2.5 text-left text-xs transition-all ${_ ? 'border-slate-800 bg-rose-500 font-black text-white shadow-[2.5px_2.5px_0px_#000]' : 'border-pink-200 bg-pink-50/80 font-bold text-slate-800 hover:translate-x-0.5 hover:bg-pink-100 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-200'}`}
                  >
                    <span className={'min-w-0 break-words font-serif'}>{v.name}</span>
                    <small
                      className={`shrink-0 rounded-full border px-2 py-0.5 font-mono text-[10px] font-bold ${_ ? 'border-white/40 bg-white/20 text-white' : 'border-pink-200 bg-pink-100 text-rose-600 dark:border-slate-600 dark:bg-slate-700 dark:text-pink-300'}`}
                    >
                      {'('}
                      {v.count}
                      {')'}
                    </small>
                  </a>
                </div>
              );
            })}
          </div>
        </aside>
        {isHalo && f === 'all' && directory && grouped.error ? (
          <div role={'alert'}>
            <p>照片加载失败，请重试。</p>
            <button type={'button'} onClick={() => window.location.reload()}>
              重新加载
            </button>
          </div>
        ) : isHalo && f === 'all' && directory && !grouped.data ? (
          <p role={'status'}>正在按分组加载照片…</p>
        ) : h.length ? (
          <SerenityGalleryGrid
            key={f}
            photos={h}
            listing={isHalo ? orderedPage : null}
            Card={SerenityGalleryCard}
          />
        ) : (
          <EmptyState
            className={'is-large panel'}
            label={'\u76f8\u518c\u8fd8\u6ca1\u6709\u7167\u7247'}
          />
        )}
      </div>
    </section>
  );
}
const ol = (n) => curios.filter((r) => r.type.toUpperCase() === n);
const Ls = (n) => (n ? curios.find((r) => r.id === n) : void 0);
const cl = (n) => n?.dateLabel || n?.occurredAt || n?.season || '';
const ns = (n) => n?.content || n?.summary || '';
function Qv(n) {
  return n
    .split(/\r?\n/)
    .flatMap((r) => {
      const u = r.match(/^\[(\d{1,2}):(\d{2}(?:\.\d+)?)\](.*)$/);
      return u?.[3]?.trim()
        ? [
            {
              time: Number(u[1]) * 60 + Number(u[2]),
              text: u[3].trim(),
            },
          ]
        : [];
    })
    .sort((r, u) => r.time - u.time);
}
function Zv(n) {
  return n
    ? n.musicProvider === 'tencent'
      ? 'QQ 音乐'
      : n.musicProvider === 'netease'
        ? '网易云音乐'
        : n.musicProvider || '私人歌单'
    : '';
}
function _DynamicElement4({ icon: icon, title: title, trailing: trailing }) {
  return (
    <header
      className={
        'flex items-center justify-between border-b-2 border-dashed border-pink-100 pb-2 dark:border-pink-900/40'
      }
    >
      <span
        className={
          'flex items-center gap-2 font-serif text-sm font-extrabold text-slate-900 dark:text-pink-100'
        }
      >
        {icon}
        <span>{title}</span>
      </span>
      {trailing}
    </header>
  );
}
function CollectionPage({ runtime: runtime }) {
  const r = themeConfig?.collectionPage;
  const {
    isMemoryTrackPlaying: isMemoryTrackPlaying,
    setIsMemoryTrackPlaying: setIsMemoryTrackPlaying,
    memorySlideIndex: memorySlideIndex,
    setMemorySlideIndex: setMemorySlideIndex,
  } = runtime;
  const x = React.useRef(null);
  const g = Ls(curioExhibit?.hero);
  const b = React.useMemo(() => {
    const Y = ol('HERO');
    return g
      ? [g, ...Y.filter((oe) => oe.id !== g.id)]
      : Y.length
        ? Y
        : curios.filter((oe) => oe.featured);
  }, [g]);
  const [h, N] = React.useState(0);
  const v = b.length ? b[h % b.length] : g;
  const _ = Ls(curioExhibit?.music);
  const B =
    React.useMemo(() => {
      const Y = curios.filter(
        (oe) => oe.type.toUpperCase() === 'MUSIC' || oe.musicTitle || oe.audioUrl,
      );
      return _ ? [_, ...Y.filter((oe) => oe.id !== _.id)] : Y;
    }, [_])[0] || _;
  const [k, R] = React.useState('');
  const [C, A] = React.useState(0);
  const j = React.useMemo(() => Qv(B?.musicLyric || k), [B?.musicLyric, k]);
  const S = (curioExhibit?.carousel ?? []).flatMap((Y) => {
    const oe = Ls(Y);
    return oe ? [oe] : [];
  });
  const T = S.length ? S : ol('PHOTO_CAROUSEL');
  const P = T.length ? memorySlideIndex % T.length : 0;
  const Q = T[P];
  const M = React.useMemo(() => {
    const Y = Ls(curioExhibit?.quote);
    const oe = ol('QUOTE');
    return Y ? [Y, ...oe.filter((Ce) => Ce.id !== Y.id)] : oe;
  }, []);
  const [L, ee] = React.useState(0);
  const re = M.length ? M[L % M.length] : void 0;
  const pe = React.useMemo(() => {
    const Y = Ls(curioExhibit?.letter);
    const oe = ol('LETTER');
    return Y ? [Y, ...oe.filter((Ce) => Ce.id !== Y.id)] : oe;
  }, []);
  const [ne, De] = React.useState(null);
  const se = Ls(curioExhibit?.fragment) || ol('MEMORY')[0];
  const F = Ls(curioExhibit?.photo) || ol('PHOTO_MEMORY')[0];
  const W = Ls(curioExhibit?.essay) || ol('ESSAY')[0];
  const [xe, ke] = React.useState(!1);
  const [ae, D] = React.useState(!1);
  React.useEffect(() => {
    const Y = x.current;
    !Y ||
      !B?.audioUrl ||
      (isMemoryTrackPlaying ? Y.play().catch(() => setIsMemoryTrackPlaying(!1)) : Y.pause());
  }, [B?.audioUrl, isMemoryTrackPlaying, setIsMemoryTrackPlaying]);
  React.useEffect(() => {
    R('');
    A(0);
    if (!B || B.musicLyric.trim() || !B.musicId.trim()) return;
    const Y = new AbortController();
    const oe = B.musicProvider === 'netease' ? 'netease' : 'tencent';
    fetch(
      `https://api.injahow.cn/meting/?server=${oe}&type=lrc&id=${encodeURIComponent(B.musicId)}`,
      {
        signal: Y.signal,
      },
    )
      .then((Ce) => (Ce.ok ? Ce.text() : ''))
      .then(R)
      .catch(() => {});
    return () => Y.abort();
  }, [B]);
  React.useEffect(() => {
    if (j.length < 2 || isMemoryTrackPlaying) return;
    const Y = window.setInterval(() => A((oe) => (oe + 1) % j.length), 3600);
    return () => window.clearInterval(Y);
  }, [isMemoryTrackPlaying, j.length]);
  const X = () => {
    const Y = x.current?.currentTime ?? 0;
    let oe = 0;
    for (let Ce = 0; Ce < j.length && !(j[Ce].time > Y + 0.08); Ce += 1) oe = Ce;
    A(oe);
  };
  const ie = (Y) => {
    b.length && N((oe) => (oe + Y + b.length) % b.length);
  };
  const $ = (Y) => {
    T.length && setMemorySlideIndex((oe) => (oe + Y + T.length) % T.length);
  };
  const de = async () => {
    if (v)
      try {
        await navigator.clipboard.writeText(`${v.title}
${ns(v)}`);
        ke(!0);
        window.setTimeout(() => ke(!1), 1600);
      } catch {
        ke(!1);
      }
  };
  return (
    <section
      className={'writing-center-page collection-space-page space-y-8 animate-fade-in pb-12'}
    >
      <header
        className={
          'relative overflow-hidden rounded-[28px_16px_24px_18px] border-2 border-slate-800 bg-white/90 p-6 shadow-[6px_6px_0px_#f472b6] backdrop-blur-md dark:border-pink-300/80 dark:bg-slate-900/90 dark:shadow-[6px_6px_0px_#9d174d] sm:p-8'
        }
      >
        <Tape className={'-top-3 left-10 h-6 w-24 bg-pink-300/90 dark:bg-pink-600/80'} />
        <Tape className={'-top-3 right-12 h-5 w-20 bg-amber-200/90 dark:bg-amber-400/80'} />
        <div
          className={
            'relative z-10 flex flex-col justify-between gap-6 md:flex-row md:items-center'
          }
        >
          <div className={'space-y-2'}>
            <div
              className={
                'inline-flex items-center gap-2 rounded-full border border-slate-800 bg-rose-100 px-3 py-1 text-xs font-extrabold text-rose-600 shadow-[1.5px_1.5px_0px_#000] dark:bg-slate-800 dark:text-pink-300'
              }
            >
              <BookmarkIcon className={'h-3.5 w-3.5 text-amber-500'} />
              <span>{'手帐珍藏宝箱 · TREASURES'}</span>
              <span
                className={
                  'rounded-full border border-slate-800 bg-white px-1.5 font-mono text-[10px] font-bold text-slate-800 dark:bg-slate-900 dark:text-pink-200'
                }
              >
                {curios.length}
                {' 份'}
              </span>
            </div>
            <h1
              className={
                'flex items-center gap-3 font-serif text-2xl font-black text-slate-900 dark:text-pink-100 sm:text-3xl'
              }
            >
              <span>{r?.title?.trim() || curioExhibit?.title || '手帐珍藏'}</span>
              <DynamicElement className={'h-7 w-7 animate-spin-slow text-pink-400'} />
            </h1>
            <p className={'max-w-xl text-xs italic text-slate-600 dark:text-slate-300 sm:text-sm'}>
              {r?.description?.trim() ||
                curioExhibit?.description ||
                '有些夏天没有离开，只是被收进了一张旧照片与一首老歌里。'}
            </p>
          </div>
          <div
            className={
              'flex items-center gap-2 rounded-full border-2 border-slate-800 bg-pink-100/90 p-1.5 shadow-[2px_2px_0px_#000] dark:bg-slate-800'
            }
          >
            <span
              className={
                'flex items-center gap-2 rounded-full border border-slate-800 bg-rose-500 px-4 py-2 text-xs font-black text-white shadow-[1.5px_1.5px_0px_#000]'
              }
            >
              <BookmarkIcon className={'h-4 w-4'} />
              {'手帐珍藏'}
              <small className={'rounded-full bg-white/30 px-2 py-0.5 font-mono text-[10px]'}>
                {'REC'}
              </small>
            </span>
          </div>
        </div>
      </header>
      {!curios.length ? (
        <EmptyState
          className={'is-large panel'}
          label={'\u6682\u65e0\u5df2\u53d1\u5e03\u7684\u85cf\u54c1'}
          hint={
            '\u8bf7\u786e\u8ba4\u62fe\u5149\u85cf\u9986\u63d2\u4ef6\u5df2\u542f\u7528\uff0c\u5e76\u5728\u63d2\u4ef6\u4e2d\u53d1\u5e03\u85cf\u54c1\u3001\u914d\u7f6e\u5c55\u9648\u3002'
          }
        />
      ) : null}
      <div className={'grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12'}>
        <section
          className={
            'relative flex flex-col justify-between space-y-6 overflow-hidden rounded-[26px_16px_22px_18px] border-2 border-slate-800 bg-white/95 p-6 shadow-[5px_5px_0px_#f472b6] dark:border-pink-300/80 dark:bg-slate-900/95 dark:shadow-[5px_5px_0px_#9d174d] sm:p-7 lg:col-span-8 xl:col-span-9'
          }
        >
          <Tape className={'-top-3 left-8 h-5 w-20 bg-amber-200/90 dark:bg-amber-400/80'} />
          <div
            className={
              'flex items-center justify-between border-b-2 border-dashed border-pink-100 pb-3 dark:border-pink-900/40'
            }
          >
            <span className={'flex items-center gap-2'}>
              <i
                className={
                  'rounded-lg border border-slate-800 bg-pink-100 p-1 text-rose-500 dark:bg-slate-800'
                }
              >
                <SparklesIcon className={'h-3.5 w-3.5'} />
              </i>
              <strong
                className={
                  'font-mono text-xs font-black tracking-wider text-slate-500 dark:text-slate-400'
                }
              >
                {'今日珍藏 · FEATURED'}
              </strong>
            </span>
            <span className={'flex items-center gap-3'}>
              <b
                className={
                  'rounded-full border border-slate-800 bg-pink-50 px-2.5 py-1 font-mono text-xs font-black text-slate-600 shadow-[1px_1px_0px_#000] dark:bg-slate-800 dark:text-pink-200'
                }
              >
                {b.length ? h + 1 : 0}
                {' / '}
                {b.length}
              </b>
              <span className={'flex items-center gap-1'}>
                <button
                  type={'button'}
                  onClick={() => ie(-1)}
                  disabled={b.length < 2}
                  className={
                    'cursor-pointer rounded-xl border-2 border-slate-800 bg-slate-100 p-1.5 text-slate-700 shadow-[1px_1px_0px_#000] transition-colors hover:bg-rose-100 disabled:cursor-default disabled:opacity-40 dark:bg-slate-800 dark:text-slate-200'
                  }
                >
                  <ChevronLeftIcon className={'h-3.5 w-3.5'} />
                </button>
                <button
                  type={'button'}
                  onClick={() => ie(1)}
                  disabled={b.length < 2}
                  className={
                    'cursor-pointer rounded-xl border-2 border-slate-800 bg-slate-100 p-1.5 text-slate-700 shadow-[1px_1px_0px_#000] transition-colors hover:bg-rose-100 disabled:cursor-default disabled:opacity-40 dark:bg-slate-800 dark:text-slate-200'
                  }
                >
                  <ChevronRightIcon className={'h-3.5 w-3.5'} />
                </button>
              </span>
            </span>
          </div>
          {v ? (
            <React.Fragment>
              <div className={'my-auto space-y-3 py-2'}>
                <h2
                  className={
                    'font-serif text-xl font-extrabold leading-tight text-slate-900 dark:text-pink-100 sm:text-2xl md:text-3xl'
                  }
                >
                  {'“'}
                  {v.title}
                  {'”'}
                </h2>
                {ns(v) ? (
                  <p
                    className={
                      'rounded-r-xl border-l-[3px] border-rose-400 bg-pink-50/50 py-1 pl-3 text-xs italic leading-relaxed text-slate-600 dark:bg-slate-800/40 dark:text-slate-300 sm:text-sm'
                    }
                  >
                    {ns(v)}
                  </p>
                ) : null}
              </div>
              <div
                className={
                  'space-y-3 border-t-2 border-dashed border-pink-100 pt-3 dark:border-pink-900/40'
                }
              >
                <div className={'flex flex-wrap items-center gap-2'}>
                  {v.tags.map((Y) => (
                    <span
                      key={Y}
                      className={
                        'rounded-full border border-slate-800 bg-pink-100 px-2.5 py-0.5 text-[11px] font-bold text-rose-800 shadow-[1px_1px_0px_#000] dark:bg-slate-800 dark:text-pink-200'
                      }
                    >
                      {'#'}
                      {Y}
                    </span>
                  ))}
                </div>
                <div
                  className={
                    'flex flex-col justify-between gap-3 text-xs sm:flex-row sm:items-center'
                  }
                >
                  <span
                    className={
                      'flex items-center gap-1.5 font-mono font-bold text-slate-500 dark:text-slate-400'
                    }
                  >
                    <CalendarDaysIcon className={'h-3.5 w-3.5 text-rose-400'} />
                    {[cl(v), v.location].filter(Boolean).join(' · ') || '收藏于此刻'}
                  </span>
                  <span className={'flex items-center gap-2'}>
                    <button
                      type={'button'}
                      onClick={() => D((Y) => !Y)}
                      className={`flex cursor-pointer items-center gap-1.5 rounded-xl border-2 border-slate-800 px-3 py-1.5 text-xs font-extrabold shadow-[1.5px_1.5px_0px_#000] transition-all ${ae ? 'bg-rose-500 text-white' : 'bg-white text-slate-700 hover:bg-rose-100 dark:bg-slate-800 dark:text-slate-200'}`}
                    >
                      <HeartIcon
                        className={`h-3.5 w-3.5 ${ae ? 'fill-current' : 'text-rose-500'}`}
                      />
                      {'珍藏'}
                    </button>
                    <button
                      type={'button'}
                      onClick={de}
                      className={
                        'flex cursor-pointer items-center gap-1.5 rounded-xl border-2 border-slate-800 bg-white px-3 py-1.5 text-xs font-extrabold text-slate-700 shadow-[1.5px_1.5px_0px_#000] transition-all hover:bg-rose-100 dark:bg-slate-800 dark:text-slate-200'
                      }
                    >
                      <CopyIcon className={'h-3.5 w-3.5 text-indigo-500'} />
                      {xe ? '已复制' : '复制语录'}
                    </button>
                  </span>
                </div>
              </div>
            </React.Fragment>
          ) : (
            <EmptyState
              className={'is-large'}
              label={'今日珍藏暂无数据'}
              hint={'在拾光藏馆中添加今日珍藏后显示'}
            />
          )}
        </section>
        <section
          className={
            'relative flex flex-col justify-center overflow-hidden rounded-[26px_16px_22px_18px] border-2 border-slate-800 bg-white/95 p-5 shadow-[5px_5px_0px_#f472b6] dark:border-pink-300/80 dark:bg-slate-900/95 dark:shadow-[5px_5px_0px_#9d174d] lg:col-span-4 xl:col-span-3'
          }
        >
          <Oa
            className={
              'absolute -top-3 right-6 h-9 w-5 -rotate-12 text-rose-400 dark:text-pink-300'
            }
          />
          {B ? (
            <React.Fragment>
              {B.audioUrl ? (
                <audio
                  ref={x}
                  src={B.audioUrl}
                  preload={'metadata'}
                  onTimeUpdate={X}
                  onSeeked={X}
                  onEnded={() => {
                    setIsMemoryTrackPlaying(!1);
                    A(0);
                  }}
                />
              ) : null}
              <div className={`curio-music-player ${isMemoryTrackPlaying ? 'is-playing' : ''}`}>
                <div className={'curio-music-stage'}>
                  <div className={'curio-lyric-carousel'} aria-live={'polite'}>
                    <p key={`${B.id}-${C}`}>{j[C]?.text || '歌词正在自动识别…'}</p>
                    {j.length > 1 ? (
                      <small>
                        {String(C + 1).padStart(2, '0')}
                        {' / '}
                        {String(j.length).padStart(2, '0')}
                      </small>
                    ) : null}
                  </div>
                  <div className={'curio-record-column'}>
                    <div className={'curio-turntable'}>
                      <button
                        className={'curio-vinyl'}
                        type={'button'}
                        disabled={!B.audioUrl}
                        aria-label={
                          isMemoryTrackPlaying
                            ? `暂停《${B.musicTitle || B.title}》`
                            : `播放《${B.musicTitle || B.title}》`
                        }
                        aria-pressed={isMemoryTrackPlaying}
                        onClick={() => setIsMemoryTrackPlaying((Y) => !Y)}
                      >
                        <span className={'curio-vinyl-grooves'} />
                        <span className={'curio-vinyl-label'}>
                          {B.musicCover || B.cover ? (
                            <img
                              src={B.musicCover || B.cover}
                              alt={`${B.musicTitle || B.title} 唱片封面`}
                            />
                          ) : (
                            <span />
                          )}
                        </span>
                        <span className={'curio-vinyl-control'}>
                          {isMemoryTrackPlaying ? <PauseIcon size={12} /> : <PlayIcon size={12} />}
                        </span>
                      </button>
                      <span className={'curio-tonearm'} aria-hidden={'true'}>
                        <i />
                        <b />
                      </span>
                    </div>
                    <header className={'curio-music-heading'}>
                      <h3>{B.musicTitle || B.title}</h3>
                      <strong>
                        {[B.musicArtist, B.musicAlbum].filter(Boolean).join(' · ') || B.summary}
                      </strong>
                      <small>{Zv(B)}</small>
                    </header>
                  </div>
                </div>
              </div>
            </React.Fragment>
          ) : (
            <EmptyState
              className={'is-large'}
              label={'黑胶音乐暂无数据'}
              hint={'配置音乐珍藏后显示'}
            />
          )}
        </section>
      </div>
      <div className={'grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12'}>
        <div className={'flex flex-col justify-between gap-6 lg:col-span-8'}>
          <div className={'grid grid-cols-1 items-stretch gap-6 md:grid-cols-2'}>
            <section
              className={
                'relative flex flex-col justify-between space-y-3 rounded-[24px_16px_22px_18px] border-2 border-slate-800 bg-white/95 p-5 shadow-[5px_5px_0px_#f472b6] dark:border-pink-300/80 dark:bg-slate-900/95 dark:shadow-[5px_5px_0px_#9d174d]'
              }
            >
              <Tape className={'-top-3 left-6 h-4 w-16 bg-pink-300/90 dark:bg-pink-600/80'} />
              <_DynamicElement4
                icon={<CameraIcon className={'h-4 w-4 text-rose-500'} />}
                title={'记忆轮播'}
                trailing={
                  <span className={'flex items-center gap-1'}>
                    <button
                      type={'button'}
                      onClick={() => $(-1)}
                      className={
                        'cursor-pointer rounded-lg border border-slate-800 bg-slate-100 p-1 text-slate-600 hover:bg-rose-100 dark:bg-slate-800'
                      }
                    >
                      <ChevronLeftIcon className={'h-3 w-3'} />
                    </button>
                    <b className={'px-1 font-mono text-[10px] text-slate-500'}>
                      {T.length ? P + 1 : 0}
                      {'/'}
                      {T.length}
                    </b>
                    <button
                      type={'button'}
                      onClick={() => $(1)}
                      className={
                        'cursor-pointer rounded-lg border border-slate-800 bg-slate-100 p-1 text-slate-600 hover:bg-rose-100 dark:bg-slate-800'
                      }
                    >
                      <ChevronRightIcon className={'h-3 w-3'} />
                    </button>
                  </span>
                }
              />
              {Q ? (
                <React.Fragment>
                  <div
                    className={
                      'group/slide relative h-48 overflow-hidden rounded-2xl border-2 border-slate-800 bg-slate-100 shadow-[2px_2px_0px_#000] sm:h-52'
                    }
                  >
                    {Q.cover ? (
                      <img
                        src={Q.cover}
                        alt={Q.title}
                        className={
                          'h-full w-full object-cover transition-transform duration-500 group-hover/slide:scale-105'
                        }
                      />
                    ) : null}
                    <div
                      className={
                        'absolute inset-0 flex flex-col justify-end space-y-1 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent p-3 text-white'
                      }
                    >
                      <span
                        className={
                          'flex items-center justify-between font-mono text-[10px] font-bold text-pink-300'
                        }
                      >
                        <i className={'flex items-center gap-1 not-italic'}>
                          <MapPinIcon className={'h-3 w-3'} />
                          {Q.location || '记忆坐标'}
                        </i>
                        <time>{cl(Q)}</time>
                      </span>
                      <h3 className={'truncate font-serif text-xs font-extrabold sm:text-sm'}>
                        {Q.title}
                      </h3>
                    </div>
                  </div>
                  {ns(Q) ? (
                    <p
                      className={
                        'line-clamp-2 rounded-xl border border-pink-200 bg-pink-50/50 p-2 text-xs italic leading-relaxed text-slate-600 dark:border-pink-900/40 dark:bg-slate-800/40 dark:text-slate-300'
                      }
                    >
                      {'“'}
                      {ns(Q)}
                      {'”'}
                    </p>
                  ) : null}
                </React.Fragment>
              ) : (
                <EmptyState className={'is-large'} label={'记忆轮播暂无数据'} />
              )}
            </section>
            <section
              className={
                'relative flex flex-col justify-between space-y-3 rounded-[24px_16px_22px_18px] border-2 border-slate-800 bg-white/95 p-5 shadow-[5px_5px_0px_#f472b6] dark:border-pink-300/80 dark:bg-slate-900/95 dark:shadow-[5px_5px_0px_#9d174d]'
              }
            >
              <Oa className={'absolute -top-3 right-6 h-8 w-5 rotate-6 text-amber-400'} />
              <_DynamicElement4
                icon={<QuoteIcon className={'h-4 w-4 text-indigo-500'} />}
                title={'记忆语录'}
                trailing={
                  re?.sourceLabel ? (
                    <span
                      className={
                        'rounded-full border border-slate-800 bg-indigo-100 px-2 py-0.5 text-[10px] font-extrabold text-indigo-700 dark:bg-slate-800 dark:text-indigo-300'
                      }
                    >
                      {re.sourceLabel}
                    </span>
                  ) : null
                }
              />
              {re ? (
                <React.Fragment>
                  <div
                    className={
                      'my-auto flex min-h-[140px] flex-col justify-between space-y-3 rounded-2xl border-2 border-indigo-200/80 bg-indigo-50/50 p-3 dark:border-slate-700 dark:bg-slate-800/50'
                    }
                  >
                    <p
                      className={
                        'font-serif text-xs font-extrabold italic leading-relaxed text-slate-800 dark:text-pink-100 sm:text-sm'
                      }
                    >
                      {'“'}
                      {ns(re) || re.title}
                      {'”'}
                    </p>
                    <span
                      className={
                        'text-right font-mono text-xs font-bold text-indigo-600 dark:text-indigo-300'
                      }
                    >
                      {'— '}
                      {re.signature || re.title}
                    </span>
                  </div>
                  <div
                    className={
                      'flex items-center justify-between border-t-2 border-dashed border-pink-100 pt-2 dark:border-pink-900/40'
                    }
                  >
                    <span className={'flex gap-1'}>
                      {M.map((Y, oe) => (
                        <button
                          key={Y.id}
                          type={'button'}
                          aria-label={`查看语录 ${oe + 1}`}
                          onClick={() => ee(oe)}
                          className={`h-2 cursor-pointer rounded-full transition-all ${L === oe ? 'w-6 bg-rose-500' : 'w-2 bg-slate-300 dark:bg-slate-700'}`}
                        />
                      ))}
                    </span>
                    <span className={'font-mono text-[10px] font-bold text-slate-400'}>
                      {cl(re)}
                    </span>
                  </div>
                </React.Fragment>
              ) : (
                <EmptyState className={'is-large'} label={'记忆语录暂无数据'} />
              )}
            </section>
          </div>
          <div className={'grid grid-cols-1 items-stretch gap-6 md:grid-cols-2'}>
            <section
              className={
                'relative flex flex-col justify-between space-y-3 rounded-[24px_16px_22px_18px] border-2 border-slate-800 bg-white/95 p-5 shadow-[5px_5px_0px_#f472b6] dark:border-pink-300/80 dark:bg-slate-900/95 dark:shadow-[5px_5px_0px_#9d174d]'
              }
            >
              <Tape className={'-top-3 left-10 h-4 w-20 bg-amber-200/90 dark:bg-amber-400/80'} />
              <_DynamicElement4
                icon={<MailIcon className={'h-4 w-4 text-rose-500'} />}
                title={'私人书信'}
                trailing={
                  <span className={'font-mono text-[10px] font-bold text-slate-400'}>
                    {pe.length}
                    {' 封信件'}
                  </span>
                }
              />
              <div className={'my-auto space-y-2.5'}>
                {pe.slice(0, 3).map((Y) => (
                  <button
                    key={Y.id}
                    type={'button'}
                    onClick={() => De(Y)}
                    className={
                      'flex w-full cursor-pointer items-start gap-2.5 rounded-2xl border-2 border-slate-800 bg-slate-50 p-3 text-left shadow-[2px_2px_0px_#000] transition-all hover:border-rose-400 dark:bg-slate-800/80'
                    }
                  >
                    <span
                      className={
                        'shrink-0 rounded-xl border border-slate-800 bg-pink-100 p-2 text-rose-500 dark:bg-slate-700'
                      }
                    >
                      <MailIcon className={'h-3.5 w-3.5'} />
                    </span>
                    <span className={'min-w-0 flex-1'}>
                      <span className={'flex items-center justify-between gap-2'}>
                        <strong
                          className={
                            'truncate text-xs font-extrabold text-slate-800 dark:text-pink-100'
                          }
                        >
                          {Y.title}
                        </strong>
                        <time className={'shrink-0 font-mono text-[10px] font-bold text-slate-400'}>
                          {cl(Y)}
                        </time>
                      </span>
                      <small
                        className={
                          'mt-0.5 block truncate text-[11px] text-slate-500 dark:text-slate-400'
                        }
                      >
                        {Y.summary || Y.content || `写给 ${Y.recipient || '未来'}`}
                      </small>
                    </span>
                  </button>
                ))}
                {pe.length ? null : <EmptyState label={'私人书信暂无数据'} />}
              </div>
              {pe.length ? (
                <p className={'pt-1 text-center text-[10px] font-bold italic text-slate-400'}>
                  {'点击信件，展开一段被妥善收藏的话'}
                </p>
              ) : null}
            </section>
            <section
              className={
                'relative flex flex-col justify-between space-y-3 rounded-[24px_16px_22px_18px] border-2 border-slate-800 bg-white/95 p-5 shadow-[5px_5px_0px_#f472b6] dark:border-pink-300/80 dark:bg-slate-900/95 dark:shadow-[5px_5px_0px_#9d174d]'
              }
            >
              <Oa className={'absolute -top-3 right-8 h-8 w-5 -rotate-12 text-rose-400'} />
              <_DynamicElement4
                icon={<HeartIcon className={'h-4 w-4 fill-current text-rose-500'} />}
                title={'单张留影'}
                trailing={
                  <span className={'font-mono text-[10px] font-bold text-slate-400'}>{cl(F)}</span>
                }
              />
              {F || se ? (
                <React.Fragment>
                  {F?.cover ? (
                    <div
                      className={
                        'h-36 overflow-hidden rounded-2xl border-2 border-slate-800 bg-slate-100'
                      }
                    >
                      <img src={F.cover} alt={F.title} className={'h-full w-full object-cover'} />
                    </div>
                  ) : null}
                  <div
                    className={
                      'space-y-2 rounded-2xl border-2 border-pink-200 bg-pink-50/60 p-3 dark:border-slate-700 dark:bg-slate-800/60'
                    }
                  >
                    <p
                      className={
                        'text-xs font-bold leading-relaxed text-slate-800 dark:text-pink-100'
                      }
                    >
                      {'“'}
                      {ns(F || se) || (F || se)?.title}
                      {'”'}
                    </p>
                    <span className={'flex items-center justify-between pt-1'}>
                      <small className={'font-extrabold text-rose-500'}>
                        {'#'}
                        {(F || se)?.tags[0] || '记忆'}
                      </small>
                      <small className={'font-mono font-bold text-slate-400'}>
                        {(F || se)?.location || F?.photographer}
                      </small>
                    </span>
                  </div>
                  <span
                    className={
                      'flex items-center justify-between pt-1 text-xs font-bold text-slate-500'
                    }
                  >
                    <i className={'flex items-center gap-1 not-italic'}>
                      <Jt className={'h-3.5 w-3.5 text-pink-400'} />
                      {'记录在时光宝箱'}
                    </i>
                    <small className={'font-mono font-extrabold text-rose-500'}>
                      {'收藏于 '}
                      {F?.season || se?.season || '此刻'}
                    </small>
                  </span>
                </React.Fragment>
              ) : (
                <EmptyState className={'is-large'} label={'单张留影暂无数据'} />
              )}
            </section>
          </div>
        </div>
        <aside className={'h-full lg:col-span-4'}>
          <section
            className={
              'relative flex h-full flex-col justify-between space-y-4 rounded-[26px_16px_22px_18px] border-2 border-slate-800 bg-white/95 p-5 shadow-[5px_5px_0px_#f472b6] dark:border-pink-300/80 dark:bg-slate-900/95 dark:shadow-[5px_5px_0px_#9d174d] sm:p-6'
            }
          >
            <Tape className={'-top-3 left-12 h-5 w-24 bg-pink-300/90 dark:bg-pink-600/80'} />
            <_DynamicElement4
              icon={<SendIcon className={'h-[18px] w-[18px] text-rose-500'} />}
              title={'季节来信'}
              trailing={
                <span
                  className={
                    'rounded-full border border-slate-800 bg-rose-100 px-2.5 py-0.5 font-mono text-[10px] font-black text-rose-700 shadow-[1px_1px_0px_#000] dark:bg-slate-800 dark:text-pink-300'
                  }
                >
                  {'LETTER BOX'}
                </span>
              }
            />
            {W ? (
              <React.Fragment>
                <div
                  className={
                    'relative my-1 flex flex-1 flex-col justify-between space-y-4 overflow-hidden rounded-2xl border-2 border-slate-800 bg-gradient-to-br from-amber-50/90 via-pink-50/80 to-rose-50/90 p-4 shadow-[4px_4px_0px_#f472b6] dark:from-slate-800 dark:via-slate-800/90 dark:to-slate-900 sm:p-5'
                  }
                >
                  <span
                    className={
                      'absolute right-3 top-3 z-10 flex h-10 w-10 rotate-12 items-center justify-center rounded-full border-2 border-white bg-rose-400 font-serif text-xs font-black text-white shadow-md'
                    }
                  >
                    {'邮'}
                  </span>
                  <span
                    className={
                      'pointer-events-none absolute right-14 top-2 rotate-6 font-mono text-[9px] font-black tracking-widest text-slate-800 opacity-20 dark:text-pink-200'
                    }
                  >
                    {'AIR MAIL · '}
                    {new Date().getFullYear()}
                  </span>
                  <div className={'space-y-1.5 pr-10'}>
                    <span className={'flex items-center gap-2'}>
                      <time
                        className={
                          'rounded-full border border-slate-800 bg-white px-2.5 py-0.5 font-mono text-[10px] font-black text-rose-600 shadow-[1px_1px_0px_#000] dark:bg-slate-900 dark:text-pink-300'
                        }
                      >
                        {cl(W) || W.season}
                      </time>
                      <small className={'font-serif text-[10px] font-extrabold text-slate-500'}>
                        {'邮局寄件'}
                      </small>
                    </span>
                    <h3
                      className={
                        'pt-1 font-serif text-base font-black text-slate-900 dark:text-pink-100 sm:text-lg'
                      }
                    >
                      {W.title}
                    </h3>
                  </div>
                  <div
                    className={
                      'my-auto rounded-xl border-2 border-dashed border-rose-200 bg-white/80 p-3 shadow-inner dark:border-pink-900/60 dark:bg-slate-900/80'
                    }
                  >
                    <p
                      className={
                        'text-xs italic leading-relaxed text-slate-700 dark:text-pink-100 sm:text-sm'
                      }
                    >
                      {'“'}
                      {ns(W)}
                      {'”'}
                    </p>
                  </div>
                  <div
                    className={
                      'flex items-center justify-between border-t border-slate-200 pt-2 dark:border-slate-700'
                    }
                  >
                    <span className={'space-y-0.5'}>
                      <small className={'block font-mono text-[10px] font-bold text-slate-400'}>
                        {'SENDER / 寄件人'}
                      </small>
                      <strong
                        className={'font-serif text-xs font-black text-rose-500 dark:text-pink-300'}
                      >
                        {'— '}
                        {W.signature || 'Wangxinyang'}
                      </strong>
                    </span>
                    {W.wordCount ? (
                      <span
                        className={
                          'rounded-xl border-2 border-slate-800 bg-rose-500 px-3.5 py-2 text-xs font-black text-white shadow-[2px_2px_0px_#000]'
                        }
                      >
                        {W.wordCount}
                        {' 字'}
                      </span>
                    ) : null}
                  </div>
                </div>
                <p
                  className={
                    'flex items-center justify-center gap-1 pt-1 text-center font-serif text-[11px] font-black italic text-slate-500 dark:text-pink-300/80'
                  }
                >
                  <DynamicElement className={'h-3.5 w-3.5 text-pink-400'} />
                  <span>{curioExhibit?.footerText || '每一封季节来信，都是写给时光的诗'}</span>
                </p>
              </React.Fragment>
            ) : (
              <EmptyState className={'is-large'} label={'季节来信暂无数据'} />
            )}
          </section>
        </aside>
      </div>
      {ne ? (
        <div
          ref={(element) => attachViewportModal(element, () => De(null))}
          className={'project-detail-overlay'}
          data-modal-initial-focus
          tabIndex={-1}
          role={'dialog'}
          aria-modal={'true'}
          aria-label={ne.title}
        >
          <section
            className={
              'relative max-h-[85dvh] overflow-y-auto w-full max-w-xl space-y-5 rounded-[28px_16px_24px_18px] border-2 border-slate-800 bg-white p-6 shadow-[8px_8px_0px_#f472b6] dark:border-pink-300 dark:bg-slate-900 sm:p-8'
            }
          >
            <Tape className={'-top-3 left-10 h-5 w-24 bg-amber-200/90'} />
            <button
              type={'button'}
              onClick={() => De(null)}
              className={
                'absolute right-4 top-4 cursor-pointer rounded-xl border-2 border-slate-800 bg-slate-100 p-1.5 text-slate-600 hover:bg-rose-100 dark:bg-slate-800 dark:text-slate-200'
              }
            >
              <XIcon className={'h-4 w-4'} />
            </button>
            <header className={'space-y-2 pr-10'}>
              <small className={'font-mono text-[10px] font-black text-rose-500'}>{cl(ne)}</small>
              <h2 className={'font-serif text-xl font-black text-slate-900 dark:text-pink-100'}>
                {ne.title}
              </h2>
              {ne.recipient ? (
                <p className={'text-xs font-bold text-slate-400'}>
                  {'写给 '}
                  {ne.recipient}
                </p>
              ) : null}
            </header>
            <div
              className={
                'rounded-2xl border-2 border-dashed border-rose-200 bg-amber-50/70 p-4 text-sm leading-7 text-slate-700 dark:border-pink-900/60 dark:bg-slate-800 dark:text-slate-200'
              }
              style={{
                whiteSpace: 'pre-wrap',
                overflowWrap: 'anywhere',
              }}
            >
              {ns(ne)}
            </div>
            {ne.signature ? (
              <p className={'text-right font-serif text-sm font-black text-rose-500'}>
                {'— '}
                {ne.signature}
              </p>
            ) : null}
          </section>
        </div>
      ) : null}
    </section>
  );
}
const Jv = (n) => {
  const r = `${n.groupName} ${n.name}`.toLowerCase();
  return /键盘|输入|keyboard/.test(r)
    ? KeyboardIcon
    : /耳机|声音|音频|headphone/.test(r)
      ? HeadphonesIcon
      : /相机|摄影|影像|camera/.test(r)
        ? CameraIcon
        : /硬盘|存储|备份|storage|disk/.test(r)
          ? HardDriveIcon
          : /手机|移动|phone/.test(r)
            ? SmartphoneIcon
            : /电脑|笔记本|laptop/.test(r)
              ? LaptopIcon
              : MonitorIcon;
};
const bd = (n) => {
  if (n.createdAt) {
    const r = new Date(n.createdAt).getFullYear();
    if (r > 2e3) return `${r} - PRESENT`;
  }
  return '长期使用';
};
const Pm = (n) =>
  n.specification
    .split(/[,，/|·\n]/)
    .map((r) => r.trim())
    .filter(Boolean);
function EquipmentPage({ runtime: runtime }) {
  const u = themeConfig?.equipmentPage;
  const d = equipmentGroups.flatMap((b) => b.equipments);
  const f = d[0];
  const [x, g] = React.useState(null);
  return (
    <section className={'writing-center-page gear-space-page space-y-8 animate-fade-in pb-12'}>
      <header
        className={
          'relative overflow-hidden rounded-[28px_16px_24px_18px] border-2 border-slate-800 bg-white/90 p-6 shadow-[6px_6px_0px_#f472b6] backdrop-blur-md dark:border-pink-300/80 dark:bg-slate-900/90 dark:shadow-[6px_6px_0px_#9d174d] sm:p-8'
        }
      >
        <Tape className={'-top-3 left-10 h-6 w-24 bg-pink-300/90 dark:bg-pink-600/80'} />
        <Tape className={'-top-3 right-12 h-5 w-20 bg-amber-200/90 dark:bg-amber-400/80'} />
        <div
          className={
            'relative z-10 flex flex-col justify-between gap-6 md:flex-row md:items-center'
          }
        >
          <div className={'space-y-2'}>
            <div
              className={
                'inline-flex items-center gap-2 rounded-full border border-slate-800 bg-rose-100 px-3 py-1 text-xs font-extrabold text-rose-600 shadow-[1.5px_1.5px_0px_#000] dark:bg-slate-800 dark:text-pink-300'
              }
            >
              <LaptopIcon className={'h-3.5 w-3.5 text-indigo-500'} />
              <span>{'数码装备与工作台 · GEAR & SETUP'}</span>
              <span
                className={
                  'rounded-full border border-slate-800 bg-white px-1.5 font-mono text-[10px] font-bold text-slate-800 dark:bg-slate-900 dark:text-pink-200'
                }
              >
                {d.length}
                {' 件'}
              </span>
            </div>
            <h1
              className={
                'flex items-center gap-3 font-serif text-2xl font-black text-slate-900 dark:text-pink-100 sm:text-3xl'
              }
            >
              <span>{u?.title?.trim() || '装备'}</span>
              <DynamicElement className={'h-7 w-7 animate-spin-slow text-pink-400'} />
            </h1>
            <p className={'max-w-xl text-xs italic text-slate-600 dark:text-slate-300 sm:text-sm'}>
              {u?.description?.trim() || '不追逐参数，把真正长期使用的设备和理由记录下来。'}
            </p>
          </div>
          <span
            className={
              'flex items-center gap-2 rounded-full border-2 border-slate-800 bg-pink-100/90 p-1.5 shadow-[2px_2px_0px_#000] dark:bg-slate-800'
            }
          >
            <b
              className={
                'flex items-center gap-2 rounded-full border border-slate-800 bg-rose-500 px-4 py-2 text-xs font-black text-white shadow-[1.5px_1.5px_0px_#000]'
              }
            >
              <LaptopIcon className={'h-4 w-4'} />
              {'装备'}
              <small className={'rounded-full bg-white/30 px-2 py-0.5 font-mono text-[10px]'}>
                {String(d.length).padStart(2, '0')}
              </small>
            </b>
          </span>
        </div>
      </header>
      {f ? (
        <section
          className={
            'group relative overflow-hidden rounded-[28px_16px_24px_18px] border-2 border-slate-800 bg-white/95 p-5 shadow-[6px_6px_0px_#f472b6] dark:border-pink-300/80 dark:bg-slate-900/95 dark:shadow-[6px_6px_0px_#9d174d] sm:p-6'
          }
        >
          <Tape className={'-top-3 left-8 h-5 w-24 bg-pink-200/90 dark:bg-pink-600/80'} />
          <div className={'grid grid-cols-1 items-center gap-5 lg:grid-cols-[minmax(0,1fr)_320px]'}>
            <div className={'flex flex-col justify-center gap-3'}>
              <div className={'space-y-2'}>
                <span className={'flex flex-wrap items-center gap-2'}>
                  <b
                    className={
                      'rounded-full border border-slate-800 bg-pink-100 px-2.5 py-0.5 text-[10px] font-black text-rose-600 shadow-[1px_1px_0px_#000] dark:bg-slate-800 dark:text-pink-300'
                    }
                  >
                    {'CURRENT DESK · 当前工作台'}
                  </b>
                  <small className={'font-mono text-[10px] font-bold text-slate-400'}>
                    {'DESK SETUP & GEAR'}
                  </small>
                </span>
                <h2
                  className={
                    'flex flex-wrap items-center gap-2 font-serif text-2xl font-black tracking-wide text-slate-900 dark:text-pink-100'
                  }
                >
                  <span>{f.name}</span>
                  <small
                    className={
                      'rounded-full border border-slate-800 bg-rose-100 px-2.5 py-0.5 text-xs font-bold text-rose-600'
                    }
                  >
                    {'#'}
                    {f.groupName}
                  </small>
                </h2>
                {f.description ? (
                  <p
                    className={
                      'rounded-xl border-l-[3px] border-rose-400 bg-pink-50/50 px-3 py-2 text-xs italic leading-relaxed text-slate-600 dark:bg-slate-800/40 dark:text-slate-300'
                    }
                  >
                    {'“'}
                    {f.description}
                    {'”'}
                  </p>
                ) : null}
              </div>
              <div className={'space-y-1.5'}>
                <small className={'block font-mono text-[10px] font-extrabold text-slate-400'}>
                  {'核心配置 · HARDWARE SPECS'}
                </small>
                <div className={'flex flex-wrap gap-1.5'}>
                  {Pm(f).map((b) => (
                    <span
                      key={b}
                      className={
                        'rounded-lg border-2 border-slate-800 bg-white px-2 py-0.5 font-mono text-[10px] font-bold text-slate-700 shadow-[1px_1px_0px_#000] dark:bg-slate-800 dark:text-pink-200'
                      }
                    >
                      {b}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <button
                  type={'button'}
                  onClick={() => g(f)}
                  className={
                    'inline-flex cursor-pointer items-center gap-1.5 rounded-full border-2 border-slate-800 bg-rose-500 px-4 py-2 text-[10px] font-black text-white shadow-[2px_2px_0px_#000] transition-all hover:bg-rose-600 hover:shadow-[3px_3px_0px_#000]'
                  }
                >
                  <ExternalLinkIcon className={'h-3.5 w-3.5'} />
                  {'查看完整配置与选型理由'}
                </button>
              </div>
            </div>
            <div className={'group/image relative'}>
              <div
                className={
                  'relative h-48 overflow-hidden rounded-2xl border-2 border-slate-800 bg-slate-100 shadow-[3px_3px_0px_#000] sm:h-52'
                }
              >
                {f.cover ? (
                  <img
                    src={f.cover}
                    alt={f.name}
                    className={
                      'h-full w-full object-cover transition-transform duration-500 group-hover/image:scale-105'
                    }
                  />
                ) : (
                  <span className={'grid h-full w-full place-items-center text-pink-300'}>
                    <CpuIcon className={'h-12 w-12'} />
                  </span>
                )}
                <span
                  className={
                    'absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-80'
                  }
                />
                <span
                  className={
                    'absolute bottom-2.5 left-2.5 right-2.5 flex items-center justify-between gap-2 text-white'
                  }
                >
                  <b
                    className={
                      'truncate rounded-full border border-slate-800 bg-rose-500 px-2 py-0.5 font-mono text-[10px] font-black shadow-[1px_1px_0px_#000]'
                    }
                  >
                    {f.groupName}
                    {' · '}
                    {f.name}
                  </b>
                  <small
                    className={
                      'shrink-0 rounded-md border border-white/20 bg-black/60 px-2 py-0.5 text-[9px] font-extrabold backdrop-blur-md'
                    }
                  >
                    {bd(f)}
                  </small>
                </span>
              </div>
            </div>
          </div>
        </section>
      ) : (
        <EmptyState
          className={'is-large panel'}
          label={'装备库暂无数据'}
          hint={'装备插件添加内容后显示'}
        />
      )}
      <div className={'grid grid-cols-1 items-stretch gap-6 md:grid-cols-2'}>
        {d.map((b) => {
          const DynamicElement = Jv(b);
          return (
            <article
              key={b.id}
              onClick={() => g(b)}
              className={
                'group relative flex cursor-pointer flex-col justify-between space-y-4 rounded-[24px_16px_20px_16px] border-2 border-slate-800 bg-white/95 p-5 shadow-[4px_4px_0px_#f472b6] transition-all duration-300 hover:-translate-y-1 hover:shadow-[7px_7px_0px_#fb7185] dark:border-pink-300/80 dark:bg-slate-900/95 dark:shadow-[4px_4px_0px_#9d174d]'
              }
            >
              <Oa
                className={
                  'absolute -top-3 right-6 h-8 w-5 rotate-12 text-rose-400 dark:text-pink-300'
                }
              />
              <div className={'flex flex-col items-start gap-4 sm:flex-row'}>
                <div
                  className={
                    'relative h-28 w-full shrink-0 overflow-hidden rounded-2xl border-2 border-slate-800 bg-slate-100 shadow-[2px_2px_0px_#000] sm:w-36'
                  }
                >
                  {b.cover ? (
                    <img
                      src={b.cover}
                      alt={b.name}
                      className={
                        'h-full w-full object-cover transition-transform duration-500 group-hover:scale-105'
                      }
                    />
                  ) : (
                    <span className={'grid h-full w-full place-items-center text-slate-400'}>
                      <DynamicElement className={'h-8 w-8'} />
                    </span>
                  )}
                  <span
                    className={
                      'absolute bottom-1.5 left-1.5 flex items-center gap-1 rounded-full border border-slate-800 bg-rose-500 px-2 py-0.5 text-[9px] font-black text-white shadow-[1px_1px_0px_#000]'
                    }
                  >
                    <DynamicElement className={'h-3 w-3'} />
                    {b.groupName}
                  </span>
                </div>
                <div className={'flex-1 space-y-2'}>
                  <span className={'flex items-center justify-between gap-2'}>
                    <h2
                      className={
                        'font-serif text-lg font-black text-slate-900 transition-colors group-hover:text-rose-600 dark:text-pink-100'
                      }
                    >
                      {b.name}
                    </h2>
                    <b
                      className={
                        'rounded-md border border-slate-800 bg-pink-100 px-2 py-0.5 font-mono text-[10px] font-extrabold text-rose-700 dark:bg-slate-800 dark:text-pink-300'
                      }
                    >
                      {'在用'}
                    </b>
                  </span>
                  {b.specification ? (
                    <p className={'font-mono text-xs font-bold text-rose-600 dark:text-pink-300'}>
                      {b.specification}
                    </p>
                  ) : null}
                  {b.description ? (
                    <p
                      className={
                        'line-clamp-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300'
                      }
                    >
                      {b.description}
                    </p>
                  ) : null}
                </div>
              </div>
              <footer
                className={
                  'flex items-center justify-between border-t-2 border-dashed border-pink-100 pt-3 text-xs font-bold dark:border-pink-900/40'
                }
              >
                <time className={'font-mono text-[11px] text-slate-400'}>
                  {'启用年份: '}
                  {bd(b).replace(' - PRESENT', '')}
                </time>
                <span
                  className={
                    'flex items-center gap-1 font-extrabold text-rose-600 transition-transform group-hover:translate-x-1 dark:text-pink-300'
                  }
                >
                  {'详情'}
                  <ExternalLinkIcon className={'h-3.5 w-3.5'} />
                </span>
              </footer>
            </article>
          );
        })}
      </div>
      {x ? (
        <div
          className={
            'fixed inset-0 z-[90] grid place-items-center bg-slate-900/60 p-4 backdrop-blur-sm'
          }
          role={'dialog'}
          aria-modal={'true'}
        >
          <section
            className={
              'relative max-h-[90vh] w-full max-w-2xl space-y-6 overflow-y-auto rounded-[28px_16px_24px_18px] border-2 border-slate-800 bg-white p-6 shadow-[8px_8px_0px_#f472b6] dark:border-pink-300 dark:bg-slate-900 sm:p-8'
            }
          >
            <Tape className={'-top-3 left-10 h-5 w-24 bg-pink-300/90'} />
            <button
              type={'button'}
              onClick={() => g(null)}
              className={
                'absolute right-4 top-4 cursor-pointer rounded-xl border-2 border-slate-800 bg-slate-100 p-1.5 dark:bg-slate-800'
              }
            >
              <XIcon className={'h-4 w-4'} />
            </button>
            <header className={'space-y-2 pr-10'}>
              <span
                className={
                  'inline-flex rounded-full border border-slate-800 bg-pink-100 px-2.5 py-0.5 text-[10px] font-black text-rose-600'
                }
              >
                {x.groupName}
                {' · '}
                {bd(x)}
              </span>
              <h2 className={'font-serif text-2xl font-black text-slate-900 dark:text-pink-100'}>
                {x.name}
              </h2>
            </header>
            {x.cover ? (
              <img
                src={x.cover}
                alt={x.name}
                className={
                  'max-h-72 w-full rounded-2xl border-2 border-slate-800 object-cover shadow-[3px_3px_0px_#000]'
                }
              />
            ) : null}
            <p
              className={
                'rounded-2xl border-l-4 border-rose-400 bg-pink-50/50 p-4 text-sm leading-relaxed text-slate-700 dark:bg-slate-800/50 dark:text-slate-200'
              }
            >
              {x.description || '这件装备正在长期使用中。'}
            </p>
            <div className={'space-y-2'}>
              <small className={'font-mono text-[11px] font-black text-slate-400'}>
                {'配置与规格'}
              </small>
              <div className={'flex flex-wrap gap-2'}>
                {Pm(x).map((b) => (
                  <span
                    key={b}
                    className={
                      'rounded-xl border border-slate-800 bg-slate-100 px-3 py-1 font-mono text-xs font-bold dark:bg-slate-800'
                    }
                  >
                    {b}
                  </span>
                ))}
              </div>
            </div>
            <footer
              className={
                'flex items-center justify-between border-t-2 border-dashed border-pink-200 pt-4'
              }
            >
              <span className={'font-mono text-xs font-bold text-slate-400'}>{x.groupName}</span>
              {x.url ? (
                <a
                  href={x.url}
                  target={'_blank'}
                  rel={'noreferrer'}
                  className={
                    'flex items-center gap-1.5 rounded-xl border-2 border-slate-800 bg-rose-500 px-3 py-2 text-xs font-black text-white shadow-[2px_2px_0px_#000]'
                  }
                >
                  {'访问详情'}
                  <ExternalLinkIcon className={'h-4 w-4'} />
                </a>
              ) : null}
            </footer>
          </section>
        </div>
      ) : null}
    </section>
  );
}
const Wv = [
  {
    id: 'serenity-lumen',
    name: 'Nuonuo',
    description: '为 Halo 打造的软萌手帐主题，把文章、生活与创作档案收进一颗柔软又认真的麻薯。',
    image: '/themes/theme-nuonuo/assets/default-wallpaper.webp',
    logo: '/themes/theme-nuonuo/assets/theme-logo.webp',
    type: 'THEME',
    status: '持续维护',
    tags: ['React', 'Halo', 'TypeScript'],
    sourceUrl: 'https://github.com/WXY-333/theme-nuonuo',
    detailUrl: '',
  },
];
const Iv = [];
const Wm = (n) =>
  typeof n == 'object' && n !== null && 'realNode' in n && n.realNode ? n.realNode : n;
const Im = (n) =>
  (n || '')
    .split(/[,，/|]/)
    .map((r) => r.trim())
    .filter(Boolean);
const useProjectLikes = createUseProjectLikes(React);
function ProjectsPage({ runtime: runtime }) {
  const u = themeConfig?.projectsPage;
  const d = (themeConfig?.projectItems ?? []).flatMap((j, S) => {
    const T = Wm(j);
    return T.name?.trim()
      ? [
          {
            id: `${T.name.trim()}-${S}`,
            name: T.name.trim(),
            description: T.description?.trim() || '',
            image: themeAssetUrl(
              T.image?.trim() ||
                (T.name.trim() === 'Nuonuo'
                  ? '/themes/theme-nuonuo/assets/default-wallpaper.webp'
                  : ''),
            ),
            logo: themeAssetUrl(
              T.logo?.trim() ||
                (T.name.trim() === 'Nuonuo' ? '/themes/theme-nuonuo/assets/theme-logo.webp' : ''),
            ),
            type: T.type?.trim() || 'PROJECT',
            status: T.status?.trim() || '进行中',
            tags: Im(T.tags),
            sourceUrl:
              T.sourceUrl?.trim() ||
              (T.name.trim() === 'Nuonuo' ? 'https://github.com/WXY-333/theme-nuonuo' : ''),
            detailUrl: T.detailUrl?.trim() || '',
          },
        ]
      : [];
  });
  const f = isHalo ? d : Wv;
  const x = (themeConfig?.plannedProjects ?? []).flatMap((j, S) => {
    const T = Wm(j);
    return T.name?.trim()
      ? [
          {
            id: `${T.name.trim()}-${S}`,
            name: T.name.trim(),
            description: T.description?.trim() || '',
            target: T.target?.trim() || '计划中',
            tags: Im(T.tags),
            detailUrl: T.detailUrl?.trim() || '',
          },
        ]
      : [];
  });
  const g = isHalo ? x : Iv;
  const b = React.useMemo(() => ['全部', ...new Set(f.map((j) => j.type))], [f]);
  const [h, N] = React.useState('全部');
  const [v, _] = React.useState('');
  const [O, B] = React.useState(null);
  const [k, A] = useProjectLikes();
  const C = f.filter((j) => {
    const S = h === '全部' || j.type === h;
    const T = v.trim().toLowerCase();
    return S && (!T || `${j.name} ${j.description} ${j.tags.join(' ')}`.toLowerCase().includes(T));
  });
  return (
    <section className={'writing-center-page projects-space-page space-y-8 animate-fade-in pb-12'}>
      <header
        className={
          'relative overflow-hidden rounded-[28px_16px_24px_18px] border-2 border-slate-800 bg-white/90 p-6 shadow-[6px_6px_0px_#f472b6] backdrop-blur-md dark:border-pink-300/80 dark:bg-slate-900/90 dark:shadow-[6px_6px_0px_#9d174d] sm:p-8'
        }
      >
        <Tape className={'-top-3 left-10 h-6 w-24 bg-pink-300/90 dark:bg-pink-600/80'} />
        <Tape className={'-top-3 right-12 h-5 w-20 bg-amber-200/90 dark:bg-amber-400/80'} />
        <div
          className={
            'relative z-10 flex flex-col justify-between gap-6 md:flex-row md:items-center'
          }
        >
          <div className={'space-y-2'}>
            <div
              className={
                'inline-flex items-center gap-2 rounded-full border border-slate-800 bg-rose-100 px-3 py-1 text-xs font-extrabold text-rose-600 shadow-[1.5px_1.5px_0px_#000] dark:bg-slate-800 dark:text-pink-300'
              }
            >
              <RocketIcon className={'h-3.5 w-3.5 text-rose-500'} />
              <span>{'独立作品与创作 · PROJECTS'}</span>
              <span
                className={
                  'rounded-full border border-slate-800 bg-white px-1.5 font-mono text-[10px] font-bold text-slate-800 dark:bg-slate-900 dark:text-pink-200'
                }
              >
                {f.length}
                {' 项'}
              </span>
            </div>
            <h1
              className={
                'flex items-center gap-3 font-serif text-2xl font-black text-slate-900 dark:text-pink-100 sm:text-3xl'
              }
            >
              <span>{u?.title?.trim() || '项目'}</span>
              <DynamicElement className={'h-7 w-7 animate-spin-slow text-pink-400'} />
            </h1>
            <p className={'max-w-xl text-xs italic text-slate-600 dark:text-slate-300 sm:text-sm'}>
              {u?.description?.trim() || '从一个想法到可以被使用的作品，记录过程，也展示结果。'}
            </p>
          </div>
          <span
            className={
              'flex items-center gap-2 rounded-full border-2 border-slate-800 bg-pink-100/90 p-1.5 shadow-[2px_2px_0px_#000] dark:bg-slate-800'
            }
          >
            <b
              className={
                'flex items-center gap-2 rounded-full border border-slate-800 bg-rose-500 px-4 py-2 text-xs font-black text-white shadow-[1.5px_1.5px_0px_#000]'
              }
            >
              <RocketIcon className={'h-4 w-4 text-rose-200'} />
              {'项目'}
              <small className={'rounded-full bg-white/30 px-2 py-0.5 font-mono text-[10px]'}>
                {String(f.length).padStart(2, '0')}
              </small>
            </b>
          </span>
        </div>
      </header>
      {f.length || g.length ? (
        <React.Fragment>
          <div className={'flex flex-col justify-between gap-4 pt-2 sm:flex-row sm:items-center'}>
            <nav className={'flex items-center gap-2 overflow-x-auto pb-1'}>
              {b.map((j) => (
                <button
                  key={j}
                  type={'button'}
                  onClick={() => N(j)}
                  className={`cursor-pointer whitespace-nowrap rounded-full border px-4 py-1.5 text-xs font-black transition-all ${h === j ? 'border-slate-800 bg-rose-500 text-white shadow-[1.5px_1.5px_0px_#000]' : 'border-slate-200 bg-white text-slate-600 hover:text-rose-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400'}`}
                >
                  {j}
                  {j === '全部' ? ` (${f.length})` : ''}
                </button>
              ))}
            </nav>
            <label className={'relative'}>
              <FilterIcon className={'absolute left-2.5 top-2.5 h-3.5 w-3.5 text-slate-400'} />
              <input
                value={v}
                onChange={(j) => _(j.target.value)}
                placeholder={'搜索项目与技术...'}
                className={
                  'w-48 rounded-full border-2 border-slate-800 bg-white py-1.5 pl-8 pr-3.5 text-xs font-extrabold shadow-[1.5px_1.5px_0px_#000] outline-none focus:border-rose-500 dark:bg-slate-800 sm:w-56'
                }
              />
            </label>
          </div>
          <div className={'grid grid-cols-1 items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3'}>
            {C.map((j, S) => (
              <article
                key={j.id}
                onClick={() => B(j)}
                className={
                  'group relative flex cursor-pointer flex-col justify-between space-y-4 rounded-[24px_16px_20px_16px] border-2 border-slate-800 bg-white/95 p-5 shadow-[4px_4px_0px_#f472b6] transition-all duration-300 hover:-translate-y-1 hover:shadow-[7px_7px_0px_#fb7185] dark:border-pink-300/80 dark:bg-slate-900/95 dark:shadow-[4px_4px_0px_#9d174d]'
                }
              >
                <header
                  className={
                    'flex items-center justify-between border-b-2 border-dashed border-pink-100 pb-3 dark:border-pink-900/40'
                  }
                >
                  <span
                    className={
                      'flex items-center gap-1.5 font-mono text-xs font-black text-slate-500 dark:text-pink-300'
                    }
                  >
                    <Oa className={'h-6 w-4 rotate-12 text-rose-500'} />
                    {String(S + 1).padStart(2, '0')}
                    {' · '}
                    {j.type}
                  </span>
                  <b
                    className={
                      'rounded-full border border-slate-800 bg-emerald-100 px-2.5 py-0.5 text-[10px] font-extrabold text-emerald-700 shadow-[1px_1px_0px_#000] dark:bg-slate-800 dark:text-emerald-300'
                    }
                  >
                    {j.status}
                  </b>
                </header>
                <div className={'my-auto space-y-2'}>
                  <span className={'flex items-center gap-2'}>
                    <i
                      className={
                        'project-card-logo rounded-xl border-2 border-slate-800 bg-pink-50 p-2 text-rose-500 shadow-[1px_1px_0px_#000] dark:bg-slate-800'
                      }
                    >
                      <CodeXmlIcon className={'h-4 w-4'} />
                      {j.logo ? (
                        <img
                          src={j.logo}
                          alt={`${j.name} Logo`}
                          loading={'eager'}
                          decoding={'async'}
                          onError={(event) => {
                            event.currentTarget.hidden = true;
                          }}
                        />
                      ) : null}
                    </i>
                    <h2
                      className={
                        'font-serif text-lg font-extrabold text-slate-900 transition-colors group-hover:text-rose-500 dark:text-pink-100'
                      }
                    >
                      {j.name}
                    </h2>
                  </span>
                  {j.description ? (
                    <p
                      className={
                        'line-clamp-3 border-l-2 border-rose-400 py-1 pl-3 text-xs italic leading-relaxed text-slate-600 dark:border-rose-500 dark:text-slate-300'
                      }
                    >
                      {j.description}
                    </p>
                  ) : null}
                </div>
                <div className={'flex flex-wrap gap-1.5'}>
                  {j.tags.map((T) => (
                    <span
                      key={T}
                      className={
                        'rounded-lg border border-slate-300 bg-slate-100 px-2.5 py-0.5 font-mono text-[10px] font-bold text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                      }
                    >
                      {T}
                    </span>
                  ))}
                </div>
                <footer
                  className={
                    'flex items-center justify-end border-t-2 border-dashed border-pink-100 pt-3 text-xs text-slate-500 dark:border-pink-900/40 dark:text-slate-400'
                  }
                >
                  <span className={'flex items-center gap-2'}>
                    <button
                      type={'button'}
                      onClick={(T) => A(j, T)}
                      aria-pressed={k.has(projectLikeKey(j))}
                      aria-label={
                        k.has(projectLikeKey(j)) ? '\u53d6\u6d88\u70b9\u8d5e' : '\u70b9\u8d5e'
                      }
                      className={`cursor-pointer rounded-xl border border-slate-800 p-1.5 ${k.has(projectLikeKey(j)) ? 'bg-rose-500 text-white' : 'bg-slate-100 text-rose-500 hover:bg-rose-100 dark:bg-slate-800'}`}
                    >
                      <HeartIcon
                        className={`h-3.5 w-3.5 ${k.has(projectLikeKey(j)) ? 'fill-current' : ''}`}
                      />
                    </button>
                    <button
                      type={'button'}
                      aria-label={`Open ${j.name}`}
                      onClick={(event) => {
                        event.stopPropagation();
                        B(j);
                      }}
                      className={
                        'project-card-open rounded-xl border border-slate-900 bg-rose-500 p-1.5 text-white shadow-[1px_1px_0px_#000]'
                      }
                    >
                      <ArrowUpRightIcon className={'h-3.5 w-3.5'} />
                    </button>
                  </span>
                </footer>
              </article>
            ))}
            {g.map((j) => (
              <article
                key={j.id}
                className={
                  'relative flex flex-col justify-between space-y-4 rounded-[24px_16px_20px_16px] border-2 border-dashed border-slate-800 bg-amber-50/80 p-5 shadow-[4px_4px_0px_#f59e0b] dark:border-pink-300/80 dark:bg-slate-900/80'
                }
              >
                <header className={'flex items-center gap-2'}>
                  <i
                    className={
                      'rounded-xl border-2 border-slate-800 bg-white p-2 text-amber-500 dark:bg-slate-800'
                    }
                  >
                    <FolderGit2Icon className={'h-4 w-4'} />
                  </i>
                  <strong className={'font-serif text-base'}>
                    {j.name}
                    {' · 下一站'}
                  </strong>
                </header>
                <blockquote
                  className={'text-xs italic leading-relaxed text-slate-600 dark:text-slate-300'}
                >
                  {'“'}
                  {j.description}
                  {'”'}
                </blockquote>
                <footer
                  className={
                    'flex items-center justify-between text-[11px] font-bold text-slate-400'
                  }
                >
                  <span>
                    {j.target}
                    {j.tags.length ? ` · ${j.tags.join(' / ')}` : ''}
                  </span>
                  {j.detailUrl ? (
                    <a href={j.detailUrl} target={'_blank'} rel={'noreferrer'}>
                      <ArrowUpRightIcon className={'h-4 w-4'} />
                    </a>
                  ) : null}
                </footer>
              </article>
            ))}
          </div>
        </React.Fragment>
      ) : null}
      {O ? (
        <div
          ref={(element) => attachViewportModal(element, () => B(null))}
          className={'project-detail-overlay'}
          data-modal-initial-focus
          tabIndex={-1}
          role={'dialog'}
          aria-modal={'true'}
        >
          <section
            className={
              'relative max-h-[90vh] w-full max-w-2xl space-y-6 overflow-y-auto rounded-[28px_16px_24px_18px] border-2 border-slate-800 bg-white p-6 shadow-[8px_8px_0px_#f472b6] dark:border-pink-300 dark:bg-slate-900 sm:p-8'
            }
          >
            <Tape className={'-top-3 left-10 h-5 w-24 bg-pink-300/90'} />
            <button
              type={'button'}
              onClick={() => B(null)}
              aria-label={'关闭项目详情'}
              className={'project-dialog-close'}
            >
              {'\u00d7'}
            </button>
            <header className={'space-y-2 pr-10'}>
              <span
                className={
                  'inline-flex rounded-full border border-slate-800 bg-pink-100 px-2.5 py-0.5 text-[10px] font-black text-rose-600'
                }
              >
                {O.type}
                {' · '}
                {O.status}
              </span>
              <h2 className={'font-serif text-2xl font-black text-slate-900 dark:text-pink-100'}>
                {O.name}
              </h2>
            </header>
            {O.image ? (
              <img
                src={O.image}
                alt={O.name}
                className={
                  'max-h-72 w-full rounded-2xl border-2 border-slate-800 object-cover shadow-[3px_3px_0px_#000]'
                }
              />
            ) : null}
            <p
              className={
                'border-l-2 border-rose-400 py-1 pl-3 text-sm leading-relaxed text-slate-700 dark:border-rose-500 dark:text-slate-200'
              }
            >
              {O.description}
            </p>
            <div className={'flex flex-wrap gap-2'}>
              {O.tags.map((j) => (
                <span
                  key={j}
                  className={
                    'rounded-xl border border-slate-800 bg-slate-100 px-3 py-1 font-mono text-xs font-bold dark:bg-slate-800'
                  }
                >
                  {j}
                </span>
              ))}
            </div>
            {O.sourceUrl || O.detailUrl ? (
              <footer
                className={
                  'flex items-center justify-end border-t-2 border-dashed border-pink-200 pt-4'
                }
              >
                <span className={'flex gap-2'}>
                  {O.sourceUrl ? (
                    <a
                      href={O.sourceUrl}
                      target={'_blank'}
                      rel={'noreferrer'}
                      className={
                        'flex items-center gap-1.5 rounded-xl border-2 border-slate-800 bg-white px-3 py-2 text-xs font-black shadow-[2px_2px_0px_#000] dark:bg-slate-800'
                      }
                    >
                      <GithubIcon className={'h-4 w-4'} />
                      {'源代码'}
                    </a>
                  ) : null}
                  {O.detailUrl ? (
                    <a
                      href={O.detailUrl}
                      target={'_blank'}
                      rel={'noreferrer'}
                      className={
                        'flex items-center gap-1.5 rounded-xl border-2 border-slate-800 bg-rose-500 px-3 py-2 text-xs font-black text-white shadow-[2px_2px_0px_#000]'
                      }
                    >
                      {'项目详情'}
                      <ArrowUpRightIcon className={'h-4 w-4'} />
                    </a>
                  ) : null}
                </span>
              </footer>
            ) : null}
          </section>
        </div>
      ) : null}
    </section>
  );
}
const so = (n) => (Number.isFinite(n) ? n.toFixed(2) : '0.00');
const eh = (n) => {
  const r = Date.parse(n);
  if (!Number.isFinite(r)) return '—';
  const u = new Date(r);
  const c = u.getFullYear();
  const d = String(u.getMonth() + 1).padStart(2, '0');
  const f = String(u.getDate()).padStart(2, '0');
  return `${c}/${d}/${f}`;
};
const th = {
  items: [],
  page: 1,
  pageSize: 12,
  total: 0,
  hasMore: !1,
};
function _DynamicElement5({ sectors: sectors }) {
  const r = React.useRef(null);
  const [u, c] = React.useState(null);
  const d = u === null ? null : (sectors[u] ?? null);
  const [f, x] = React.useState(th);
  const [g, b] = React.useState(!1);
  const [h, N] = React.useState(!1);
  const [v, _] = React.useState('');
  const O = React.useRef(!1);
  React.useEffect(() => {
    if (u === null) return;
    const k = (R) => {
      R.key === 'Escape' && c(null);
    };
    document.addEventListener('keydown', k);
    return () => document.removeEventListener('keydown', k);
  }, [u]);
  React.useEffect(() => {
    const k = d?.planetsUrl?.trim();
    x(th);
    _('');
    O.current = !1;
    if (!k) {
      b(!1);
      return;
    }
    const R = new AbortController();
    b(!0);
    Vm(k, 1, 12, R.signal)
      .then(x)
      .catch((C) => {
        (C instanceof DOMException && C.name === 'AbortError') ||
          _('星球列表暂时没有抵达，请稍后再试。');
      })
      .finally(() => {
        R.signal.aborted || b(!1);
      });
    return () => R.abort();
  }, [d?.planetsUrl]);
  const B = async () => {
    const k = d?.planetsUrl?.trim();
    if (!(!k || O.current || !f.hasMore)) {
      O.current = !0;
      N(!0);
      _('');
      try {
        const R = await Vm(k, f.page + 1, f.pageSize);
        x((C) => ({
          ...R,
          items: [...C.items, ...R.items.filter((A) => !C.items.some((j) => j.id === A.id))],
        }));
      } catch {
        _('下一批星球暂时没有抵达，请稍后再试。');
      } finally {
        O.current = !1;
        N(!1);
      }
    }
  };
  React.useEffect(() => {
    const k = r.current;
    if (!k) return;
    const R = {
      left: 0,
      right: 0,
      top: 0,
      bottom: 0,
    };
    const C = Array.from(k.querySelectorAll('.astra-bubble-node')).map((fe) => ({
      el: fe,
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
      r: 24,
      dragging: !1,
      sleeping: !1,
    }));
    let A = 0;
    let j = 0;
    let S = 0;
    let T = null;
    let P = 0;
    const Q = k.querySelector('.astra-bubble-tip');
    let M = null;
    const L = 0.22;
    const ee = 0.992;
    const re = 0.62;
    const pe = (fe, G, _e) => Math.min(_e, Math.max(G, fe));
    const ne = (fe) => {
      fe.el.style.transform = `translate3d(${fe.x - fe.r}px, ${fe.y - fe.r}px, 0)`;
    };
    const De = () => {
      if (!Q || !M || Q.hidden) return;
      const fe = C.find((Qe) => Qe.el === M);
      if (!fe) return;
      const G = Q.offsetWidth;
      const _e = Q.offsetHeight;
      let ye = fe.x;
      let Je = fe.y - fe.r - _e - 12;
      Q.classList.toggle('is-below', Je < 12);
      Je < 12 && (Je = fe.y + fe.r + 12);
      ye = pe(ye, G / 2 + 12, A - G / 2 - 12);
      Q.style.transform = `translate3d(${ye}px, ${Je}px, 0) translateX(-50%)`;
    };
    const se = (fe) => {
      const G = fe.querySelector('.astra-bubble-preview-template');
      !Q || !G || (Q.replaceChildren(G.cloneNode(!0)), (Q.hidden = !1), (M = fe), De());
    };
    const F = () => {
      Q && (Q.hidden = !0);
      M = null;
    };
    const W = () => {
      for (let fe = 0; fe < C.length; fe += 1)
        for (let G = fe + 1; G < C.length; G += 1) {
          const _e = C[fe];
          const ye = C[G];
          const Je = ye.x - _e.x;
          const Qe = ye.y - _e.y;
          const ja = _e.r + ye.r + 1;
          const Pt = Math.sqrt(Je * Je + Qe * Qe) || 0.01;
          const Ie = ja - Pt;
          if (Ie <= 0) continue;
          const mt = Je / Pt;
          const kt = Qe / Pt;
          const ka = Ie * 0.5;
          const Ua = ((ye.vx - _e.vx) * mt + (ye.vy - _e.vy) * kt) * 0.5;
          const ht =
            Math.abs(Ua) > 0.035 ||
            Math.abs(_e.vx) + Math.abs(_e.vy) + Math.abs(ye.vx) + Math.abs(ye.vy) > 0.18;
          if (_e.dragging) {
            ye.sleeping = !1;
            ye.x += mt * Ie;
            ye.y += kt * Ie;
            ye.vx += mt * Math.max(1, Math.abs(_e.vx));
            ye.vy += kt * Math.max(1, Math.abs(_e.vy));
          } else if (ye.dragging) {
            _e.sleeping = !1;
            _e.x -= mt * Ie;
            _e.y -= kt * Ie;
            _e.vx -= mt * Math.max(1, Math.abs(ye.vx));
            _e.vy -= kt * Math.max(1, Math.abs(ye.vy));
          } else {
            if (_e.sleeping && ye.sleeping) continue;
            ht && ((_e.sleeping = !1), (ye.sleeping = !1));
            _e.x -= mt * ka;
            _e.y -= kt * ka;
            ye.x += mt * ka;
            ye.y += kt * ka;
            _e.vx += mt * Ua;
            _e.vy += kt * Ua;
            ye.vx -= mt * Ua;
            ye.vy -= kt * Ua;
          }
        }
    };
    const xe = () => {
      S = 0;
      let fe = 0;
      W();
      C.forEach((G) => {
        if (G.dragging) {
          G.sleeping = !1;
          fe += 1;
          ne(G);
          return;
        }
        G.sleeping ||
          ((G.x += G.vx),
          (G.y += G.vy),
          (G.vy += L),
          (G.vx *= ee),
          (G.vy *= ee),
          G.x - G.r < R.left
            ? ((G.x = G.r + R.left), (G.vx = Math.abs(G.vx) * re))
            : G.x + G.r > A - R.right && ((G.x = A - G.r - R.right), (G.vx = -Math.abs(G.vx) * re)),
          G.y - G.r < R.top
            ? ((G.y = G.r + R.top), (G.vy = Math.abs(G.vy) * re))
            : G.y + G.r > j - R.bottom &&
              ((G.y = j - G.r - R.bottom),
              (G.vy = -Math.abs(G.vy) * re),
              (G.vx *= 0.965),
              Math.abs(G.vy) < 0.8 && (G.vy = 0),
              Math.abs(G.vx) < 0.08 && (G.vx = 0)),
          Math.abs(G.vx) < 0.025 &&
            Math.abs(G.vy) < 0.025 &&
            ((G.vx = 0), (G.vy = 0), (G.sleeping = !0)),
          G.y + G.r >= j - R.bottom &&
            Math.abs(G.vx) < 0.08 &&
            Math.abs(G.vy) < 0.08 &&
            ((G.y = j - G.r - R.bottom), (G.vx = 0), (G.vy = 0), (G.sleeping = !0)),
          (fe += Math.abs(G.vx) + Math.abs(G.vy)),
          ne(G));
      });
      De();
      fe > C.length * 0.08 && (S = window.requestAnimationFrame(xe));
    };
    const ke = () => {
      S || (S = window.requestAnimationFrame(xe));
    };
    const ae = (fe) => {
      const G = A;
      const _e = j;
      const ye = Math.max(5, Math.ceil(Math.sqrt(C.length * 1.45)));
      const Je = Math.max(3, Math.ceil(C.length / ye));
      A = k.clientWidth || k.offsetWidth || 760;
      j = k.clientHeight || k.offsetHeight || 390;
      const Qe = Math.max(
        24,
        Math.min(38, Math.floor((A - 44) / (ye * 1.92)), Math.floor((j - 58) / (Je * 1.9))),
      );
      const ja = (A - Qe * 2 - R.left - R.right) / Math.max(1, ye - 1);
      const Pt = (j - Qe * 2 - R.top - R.bottom) / Math.max(1, Je - 1);
      C.forEach((Ie, mt) => {
        const kt = mt % ye;
        const ka = Math.floor(mt / ye);
        Ie.r = Qe;
        fe && G > 0 && _e > 0
          ? ((Ie.x = pe((Ie.x * A) / G, Qe + R.left, A - Qe - R.right)),
            (Ie.y = pe((Ie.y * j) / _e, Qe + R.top, j - Qe - R.bottom)))
          : ((Ie.x = pe(
              24 + Qe + kt * ja + (ka % 2) * Math.min(14, ja * 0.28),
              Qe + R.left,
              A - Qe - R.right,
            )),
            (Ie.y = pe(20 + Qe + ka * Pt, Qe + R.top, j - Qe - R.bottom)),
            (Ie.vx = (Math.random() - 0.5) * 1.8),
            (Ie.vy = (Math.random() - 0.5) * 1.2));
        Ie.sleeping = !1;
        Ie.el.style.width = `${Qe * 2}px`;
        Ie.el.style.height = `${Qe * 2}px`;
        ne(Ie);
      });
      ke();
    };
    const D = (fe) => {
      const G = k.getBoundingClientRect();
      const _e = G.width > 0 ? A / G.width : 1;
      const ye = G.height > 0 ? j / G.height : 1;
      return {
        x: (fe.clientX - G.left) * _e,
        y: (fe.clientY - G.top) * ye,
      };
    };
    const X = (fe) => {
      if (fe.button !== 0) return;
      const G = fe.target.closest('.astra-bubble-node');
      const _e = G ? C.findIndex((Qe) => Qe.el === G) : -1;
      if (_e < 0) return;
      fe.preventDefault();
      const ye = D(fe);
      const Je = C[_e];
      G.setPointerCapture(fe.pointerId);
      Je.dragging = !0;
      Je.sleeping = !1;
      Je.vx = 0;
      Je.vy = 0;
      Je.el.classList.add('is-dragging');
      F();
      T = {
        node: Je,
        pointerId: fe.pointerId,
        offsetX: ye.x - Je.x,
        offsetY: ye.y - Je.y,
        lastX: ye.x,
        lastY: ye.y,
        startX: ye.x,
        startY: ye.y,
        lastTime: performance.now(),
        moved: !1,
      };
      ke();
    };
    const ie = (fe) => {
      if (!T || T.pointerId !== fe.pointerId) return;
      fe.preventDefault();
      const G = D(fe);
      const _e = performance.now();
      const ye = Math.max(16, _e - T.lastTime);
      T.node.x = pe(G.x - T.offsetX, T.node.r + R.left, A - T.node.r - R.right);
      T.node.y = pe(G.y - T.offsetY, T.node.r + R.top, j - T.node.r - R.bottom);
      T.node.vx = ((G.x - T.lastX) / ye) * 16;
      T.node.vy = ((G.y - T.lastY) / ye) * 16;
      T.moved ||= Math.abs(G.x - T.startX) + Math.abs(G.y - T.startY) > 5;
      T.lastX = G.x;
      T.lastY = G.y;
      T.lastTime = _e;
      ne(T.node);
      ke();
    };
    const $ = (fe) => {
      if (!T || T.pointerId !== fe.pointerId) return;
      const G = T;
      G.node.dragging = !1;
      G.node.el.classList.remove('is-dragging');
      if (G.moved)
        ((G.node.el.dataset.dragged = 'true'),
          window.setTimeout(() => {
            delete G.node.el.dataset.dragged;
          }, 80));
      else {
        const _e = C.findIndex((ye) => ye === G.node);
        ((G.node.el.dataset.released = 'true'),
          c((ye) => (ye === _e ? null : _e)),
          window.setTimeout(() => {
            delete G.node.el.dataset.released;
          }, 80));
      }
      T = null;
      ke();
    };
    const de = () => {
      window.cancelAnimationFrame(P);
      P = window.requestAnimationFrame(() => ae(!0));
    };
    const Y = (fe) => {
      const G = fe.target.closest('.astra-bubble-node');
      !G || !k.contains(G) || G.classList.contains('is-dragging') || se(G);
    };
    const oe = (fe) => {
      const G = fe.target.closest('.astra-bubble-node');
      !G || G.contains(fe.relatedTarget) || F();
    };
    const Ce = (fe) => {
      const G = fe.target.closest('.astra-bubble-node');
      G && k.contains(G) && se(G);
    };
    const Be = (fe) => {
      const G = fe.target.closest('.astra-bubble-node');
      !G || G.contains(fe.relatedTarget) || F();
    };
    k.addEventListener('pointerdown', X);
    k.addEventListener('pointermove', ie);
    k.addEventListener('pointerup', $);
    k.addEventListener('pointercancel', $);
    k.addEventListener('lostpointercapture', $);
    k.addEventListener('mouseover', Y);
    k.addEventListener('mouseout', oe);
    k.addEventListener('focusin', Ce);
    k.addEventListener('focusout', Be);
    window.addEventListener('resize', de);
    const Ke = new ResizeObserver(de);
    Ke.observe(k);
    ae(!1);
    return () => {
      S && window.cancelAnimationFrame(S);
      P && window.cancelAnimationFrame(P);
      k.removeEventListener('pointerdown', X);
      k.removeEventListener('pointermove', ie);
      k.removeEventListener('pointerup', $);
      k.removeEventListener('pointercancel', $);
      k.removeEventListener('lostpointercapture', $);
      k.removeEventListener('mouseover', Y);
      k.removeEventListener('mouseout', oe);
      k.removeEventListener('focusin', Ce);
      k.removeEventListener('focusout', Be);
      window.removeEventListener('resize', de);
      Ke.disconnect();
    };
  }, [sectors]);
  return (
    <div className={'astra-bubble-field'} ref={r}>
      {sectors.map((k, R) => (
        <button
          key={k.nodeId || `${k.name}-${R}`}
          className={`astra-bubble-node${u === R ? ' is-selected' : ''}`}
          type={'button'}
          aria-label={`查看 ${k.name}`}
          onClick={(C) => {
            if (
              C.currentTarget.dataset.dragged === 'true' ||
              C.currentTarget.dataset.released === 'true'
            ) {
              C.preventDefault();
              return;
            }
            c((A) => (A === R ? null : R));
          }}
          data-bubble-index={R}
        >
          <span className={'astra-bubble-orb'}>
            {k.avatar ? (
              <img src={k.avatar} alt={''} referrerPolicy={'no-referrer'} />
            ) : (
              <span aria-hidden={'true'}>{k.name.slice(0, 1)}</span>
            )}
          </span>
          <span className={'astra-bubble-preview-template'} aria-hidden={'true'}>
            <span className={'astra-bubble-preview-main'}>
              <span className={'astra-bubble-preview-avatar'}>
                {k.avatar ? (
                  <img src={k.avatar} alt={''} referrerPolicy={'no-referrer'} />
                ) : (
                  <span>{k.name.slice(0, 1)}</span>
                )}
              </span>
              <span className={'astra-bubble-preview-body'}>
                <strong>{k.name}</strong>
                <small>{k.description || k.nodeId || 'AstraHub 邻星'}</small>
              </span>
            </span>
            <span className={'astra-bubble-preview-footer'}>
              <span>
                {'影响力 '}
                {so(k.influence)}
              </span>
              <span>
                {'可信度 '}
                {so(k.trust)}
              </span>
              <span>
                {k.friendCount}
                {' 星球'}
              </span>
            </span>
          </span>
        </button>
      ))}
      <span className={'astra-bubble-tip'} hidden={!0} />
      {d ? (
        <div className={'astra-bubble-modal'} role={'presentation'} onClick={() => c(null)}>
          <section
            className={'astra-bubble-dialog'}
            role={'dialog'}
            aria-modal={'true'}
            aria-label={`${d.name} 星系信息`}
            onClick={(k) => k.stopPropagation()}
          >
            <button
              className={'astra-bubble-dialog-close'}
              type={'button'}
              aria-label={'关闭星系信息'}
              onClick={() => c(null)}
            >
              <XIcon size={14} />
            </button>
            <div className={'astra-bubble-dialog-orbit'} aria-hidden={'true'}>
              <i />
              <i />
              <OrbitIcon size={19} />
            </div>
            <div className={'astra-bubble-dialog-layout'}>
              <div className={'astra-bubble-dialog-summary'}>
                <header>
                  <span className={'astra-bubble-dialog-avatar'}>
                    {d.avatar ? (
                      <img src={d.avatar} alt={''} referrerPolicy={'no-referrer'} />
                    ) : (
                      <span>{d.name.slice(0, 1)}</span>
                    )}
                  </span>
                  <div>
                    <small>{'ASTRA NEIGHBOR'}</small>
                    <h2>{d.name}</h2>
                    <p>{d.nodeId || 'Federated Planet'}</p>
                  </div>
                </header>
                <p className={'astra-bubble-dialog-description'}>{d.description || '暂无介绍'}</p>
                <div className={'astra-bubble-dialog-metrics'}>
                  <span>
                    <small>{'影响力'}</small>
                    <strong>{so(d.influence)}</strong>
                  </span>
                  <span>
                    <small>{'可信度'}</small>
                    <strong>{so(d.trust)}</strong>
                  </span>
                  <span>
                    <small>{'星球'}</small>
                    <strong>{d.friendCount}</strong>
                  </span>
                </div>
                <div className={'astra-bubble-dialog-dates'}>
                  <span>
                    <small>{'加入'}</small>
                    <strong>{eh(d.joinedAt)}</strong>
                  </span>
                  <span>
                    <small>{'活跃'}</small>
                    <strong>{eh(d.activeAt || d.syncTime)}</strong>
                  </span>
                </div>
                <footer>
                  <span>
                    <ShieldCheckIcon size={11} />
                    {d.activeAt || d.syncTime
                      ? `同步于 ${d.activeAt || d.syncTime}`
                      : '星链连接正常'}
                  </span>
                  {d.url ? (
                    <a href={d.url} target={'_blank'} rel={'noreferrer'}>
                      {'访问星系'}
                      <ExternalLinkIcon size={11} />
                    </a>
                  ) : null}
                </footer>
              </div>
              <section className={'astra-bubble-planets'} aria-label={'当前星系的星球列表'}>
                <header>
                  <div>
                    <OrbitIcon size={12} />
                    <strong>{'星球详情'}</strong>
                  </div>
                  <span>{g ? '同步中' : `${f.total || d.friendCount} 颗星球`}</span>
                </header>
                {g ? (
                  <div className={'astra-bubble-planets-loading'}>
                    <LoaderCircleIcon size={16} />
                    <span>{'正在读取当前星系的星球列表…'}</span>
                  </div>
                ) : v && !f.items.length ? (
                  <div className={'astra-bubble-planets-empty'}>{v}</div>
                ) : f.items.length ? (
                  <div
                    className={'astra-bubble-planet-list'}
                    tabIndex={0}
                    aria-label={'星球列表，向下滚动自动加载'}
                    onScroll={(k) => {
                      const R = k.currentTarget;
                      R.scrollHeight - R.scrollTop - R.clientHeight < 36 && B();
                    }}
                  >
                    {f.items.map((k) => (
                      <article key={k.id} className={'astra-bubble-planet'}>
                        <span>
                          {k.avatar ? (
                            <img
                              src={k.avatar}
                              alt={''}
                              loading={'eager'}
                              referrerPolicy={'no-referrer'}
                            />
                          ) : (
                            k.name.slice(0, 1)
                          )}
                        </span>
                        <div>
                          <strong>{k.name}</strong>
                          <small>{k.description || k.id}</small>
                        </div>
                        {k.url ? (
                          <a
                            href={k.url}
                            target={'_blank'}
                            rel={'noreferrer'}
                            aria-label={`访问 ${k.name}`}
                          >
                            <ExternalLinkIcon size={10} />
                          </a>
                        ) : (
                          <i aria-hidden={'true'} />
                        )}
                      </article>
                    ))}
                    <div
                      className={`astra-bubble-planet-scroll-state${h ? ' is-loading' : ''}`}
                      aria-live={'polite'}
                    >
                      {h ? (
                        <React.Fragment>
                          <LoaderCircleIcon size={11} />
                          <span>{'正在同步下一批星球…'}</span>
                        </React.Fragment>
                      ) : f.hasMore ? (
                        <React.Fragment>
                          <OrbitIcon size={11} />
                          <span>{'继续下滑，自动加载更多'}</span>
                        </React.Fragment>
                      ) : (
                        <span>{'已抵达当前星系边界'}</span>
                      )}
                    </div>
                  </div>
                ) : (
                  <div className={'astra-bubble-planets-empty'}>{'当前星系还没有公开星球。'}</div>
                )}
                {v && f.items.length ? <p className={'astra-bubble-planets-error'}>{v}</p> : null}
              </section>
            </div>
          </section>
        </div>
      ) : null}
    </div>
  );
}
const aj = {
  available: !0,
  generatedAt: '',
  profile: {
    siteName: 'Wangxinyang',
    avatarUrl: '',
    siteUrl: '/',
    bio: '行走在数字荒原的观察者，用文字与代码锚定一片宁静星域。',
    constellation: '热爱可抵岁月漫长',
    nodeSlug: "Serenity's Blog",
    orbitUrl: '/',
    routeCoordinate: '',
    planetSlot: 'Slot: site_95e34821799d31f9',
    rssStatus: 'verified',
    onlineStatus: 'online',
    lastSyncTime: '',
    publicKeyMasked: '749fef...08b3',
    relationCount: 8,
  },
  sectors: Oy.map((n) => ({
    name: n.name,
    avatar: placeholderImages[n.avatar % placeholderImages.length],
    description: n.note,
    influence: Number(n.influence),
    trust: Number(n.trust),
    friendCount: n.planets,
    syncTime: '',
    url: `https://${n.domain}`,
    nodeId: n.domain,
    relationCount: n.planets,
    joinedAt: '',
    activeAt: '',
    planetsUrl: '',
  })),
  posts: u1.map((n, r) => ({
    title: n.title,
    description: n.summary,
    url: '#',
    siteUrl: '#',
    publishTime: n.time,
    avatar: placeholderImages[r % placeholderImages.length],
    nodeName: n.site,
    siteName: n.site,
    source: n.site,
    type: n.kind,
    tags: [],
  })),
  relationCount: 8,
};
const sj = (n) => {
  const r = new Date(n);
  if (!n || Number.isNaN(r.getTime())) return n;
  const u = Math.max(0, Math.floor((Date.now() - r.getTime()) / 1e3));
  return u < 60
    ? '刚刚'
    : u < 3600
      ? `${Math.floor(u / 60)} 分钟前`
      : u < 86400
        ? `${Math.floor(u / 3600)} 小时前`
        : u < 2592e3
          ? `${Math.floor(u / 86400)} 天前`
          : `${r.getFullYear()}/${String(r.getMonth() + 1).padStart(2, '0')}/${String(r.getDate()).padStart(2, '0')}`;
};
function NeighborsPage({ runtime: runtime }) {
  const u = themeConfig?.neighborsPage;
  const [c, d] = React.useState(isHalo ? null : aj);
  React.useEffect(() => {
    if (!isHalo) return;
    const S = new AbortController();
    let T;
    let P = 0;
    let Q = !1;
    const M = () => {
      if (Q) return;
      const L = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
      T = new WebSocket(`${L}//${window.location.host}${sv}`);
      T.onmessage = (ee) => {
        try {
          d(x1(JSON.parse(String(ee.data))));
        } catch {}
      };
      T.onclose = () => {
        Q || (P = window.setTimeout(M, 5e3));
      };
    };
    rv(S.signal)
      .then((L) => {
        d(L);
        M();
      })
      .catch((L) => {
        L instanceof DOMException && L.name;
      });
    return () => {
      Q = !0;
      S.abort();
      window.clearTimeout(P);
      T?.close();
    };
  }, []);
  const f = c?.profile;
  const x = c?.available ? c.sectors : [];
  const g = c?.available ? c.posts.filter((S) => S.type.trim().toLowerCase() !== 'rss') : [];
  const b = c?.available ? c.relationCount || x.length : 0;
  const h = !!astraHubStatus?.linked;
  const N = !!astraHubStatus?.healthy;
  const v = h
    ? [astraHubStatus?.nodeName, astraHubStatus?.brand].map((S) => S?.trim() || '').find(Boolean)
    : '';
  const _ = f?.siteName?.trim() || v || '';
  const O = f?.constellation?.trim() || (h ? astraHubStatus?.primarySuffix?.trim() : '') || '';
  const B = f?.avatarUrl || '';
  const k = f?.bio?.trim() || (h ? astraHubStatus?.secondaryLine?.trim() : '') || '';
  const R = f?.onlineStatus === 'online' || N;
  const C = f?.siteUrl?.trim() || f?.orbitUrl?.trim() || '';
  const A = [
    {
      label: '星系代号 / Home Sector',
      value: O,
      detail: f?.routeCoordinate || c?.generatedAt || '',
    },
    {
      label: '星球代号 / Planet ID',
      value: f?.nodeSlug?.trim() || v || '',
      detail: f?.planetSlot?.trim() || '',
    },
    {
      label: '联邦签名 / Signature',
      value: f?.publicKeyMasked?.trim() || '',
      detail: f?.rssStatus?.trim() || '',
    },
    {
      label: '星图遥测 / Telemetry',
      value: b ? `${b} sectors linked` : '',
      detail: R ? 'ONLINE' : h ? 'LINKED' : '',
    },
  ].filter((S) => S.value);
  const j = !!(_ || x.length || g.length);
  return (
    <section className={'writing-center-page space-y-6 animate-fade-in pb-12'}>
      <header
        className={
          'relative overflow-hidden rounded-[28px_16px_24px_18px] border-2 border-slate-800 bg-white/95 p-6 shadow-[6px_6px_0px_#f472b6] backdrop-blur-md dark:border-pink-300/80 dark:bg-slate-900/95 dark:shadow-[6px_6px_0px_#9d174d] sm:p-8'
        }
      >
        <Tape className={'-top-3 left-10 h-6 w-24 bg-pink-300/90 dark:bg-pink-600/80'} />
        <Tape className={'-top-3 right-12 h-5 w-20 bg-amber-200/90 dark:bg-amber-400/80'} />
        <div
          className={
            'relative z-10 flex flex-col justify-between gap-6 md:flex-row md:items-center'
          }
        >
          <div className={'space-y-2'}>
            <div
              className={
                'inline-flex items-center gap-2 rounded-full border border-slate-800 bg-rose-100 px-3 py-1 text-xs font-extrabold text-rose-600 shadow-[1.5px_1.5px_0px_#000] dark:bg-slate-800 dark:text-pink-300'
              }
            >
              <GlobeIcon className={'h-3.5 w-3.5 text-sky-500'} />
              <span>{'邻星网络 · NEIGHBORS'}</span>
              <span
                className={
                  'rounded-full border border-slate-800 bg-white px-1.5 font-mono text-[10px] text-slate-800 dark:bg-slate-900 dark:text-pink-200'
                }
              >
                {b}
                {' 星'}
              </span>
            </div>
            <h1
              className={
                'flex items-center gap-3 font-serif text-2xl font-extrabold text-slate-900 dark:text-pink-100 sm:text-3xl'
              }
            >
              <span>{u?.title?.trim() || '邻星'}</span>
              <DynamicElement className={'h-7 w-7 animate-spin-slow text-pink-400'} />
            </h1>
            <p className={'max-w-xl text-xs italic text-slate-600 dark:text-slate-300 sm:text-sm'}>
              {u?.description?.trim() || '隔着很远的屏幕，也能因为一句认真写下的话彼此认出。'}
            </p>
          </div>
          <span
            className={
              'flex items-center gap-2 rounded-full border-2 border-slate-800 bg-pink-100/90 p-1.5 shadow-[2px_2px_0px_#000] dark:bg-slate-800'
            }
          >
            <b
              className={
                'flex items-center gap-2 rounded-full border border-slate-800 bg-rose-500 px-4 py-2 text-xs font-black text-white shadow-[1.5px_1.5px_0px_#000]'
              }
            >
              <GlobeIcon className={'h-4 w-4 text-sky-200'} />
              {'邻星'}
              <small className={'rounded-full bg-white/30 px-2 py-0.5 font-mono text-[10px]'}>
                {String(b).padStart(2, '0')}
              </small>
            </b>
          </span>
        </div>
      </header>
      {j ? (
        <React.Fragment>
          <section
            className={
              'neighbors-planet-card relative space-y-4 overflow-hidden rounded-[28px_16px_24px_18px] border-2 border-slate-800 bg-white/95 p-6 shadow-[6px_6px_0px_#f472b6] backdrop-blur-md dark:border-pink-300/80 dark:bg-slate-900/95 dark:shadow-[6px_6px_0px_#9d174d]'
            }
          >
            <Tape className={'-top-3 left-10 h-5 w-24 bg-pink-300 dark:bg-pink-600'} />
            <div className={'relative z-10'}>
              <div className={'flex min-w-0 items-center gap-4'}>
                <span
                  className={
                    'relative grid h-16 w-16 shrink-0 place-items-center rounded-full border-[3px] border-slate-800 bg-pink-50 font-serif text-xl font-black text-rose-500 shadow-[2px_2px_0px_#000]'
                  }
                >
                  <span className={'h-full w-full overflow-hidden rounded-full'}>
                    {B ? (
                      <img
                        src={B}
                        alt={''}
                        referrerPolicy={'no-referrer'}
                        className={'h-full w-full object-cover'}
                      />
                    ) : (
                      <span className={'grid h-full w-full place-items-center'}>
                        {_.slice(0, 1)}
                      </span>
                    )}
                  </span>
                  {R ? (
                    <small
                      className={
                        'absolute -right-1 -top-1 rounded-full border border-slate-800 bg-emerald-500 px-1.5 py-0.5 font-mono text-[8px] font-black tracking-wider text-white'
                      }
                    >
                      {'ONLINE'}
                    </small>
                  ) : null}
                </span>
                <div className={'min-w-0 flex-1 space-y-1'}>
                  <h2
                    className={
                      'truncate font-serif text-2xl font-black text-slate-900 dark:text-pink-100'
                    }
                  >
                    {_ || 'Serenity 星球'}
                  </h2>
                  <p
                    className={
                      'line-clamp-2 max-w-3xl font-serif text-xs leading-5 text-slate-500 dark:text-slate-400'
                    }
                  >
                    {k || '这颗星球正在整理自己的广播介绍。'}
                  </p>
                  <div className={'flex flex-wrap items-center gap-1.5 pt-1'}>
                    <span
                      className={
                        'inline-flex h-5 items-center rounded-full border border-slate-800 bg-rose-500 px-2 font-mono text-[9px] font-black text-white'
                      }
                    >
                      {'星系'}
                    </span>
                    {O ? (
                      <span
                        className={
                          'inline-flex h-5 items-center rounded-full border border-slate-800 bg-pink-50 px-2 font-mono text-[9px] font-bold text-rose-600 dark:bg-slate-800 dark:text-pink-300'
                        }
                      >
                        {O}
                      </span>
                    ) : null}
                    {C ? (
                      <a
                        href={C}
                        target={'_blank'}
                        rel={'noreferrer'}
                        className={
                          'inline-flex h-5 items-center gap-1 rounded-full border border-slate-800 bg-violet-600 px-2 font-mono text-[9px] font-black text-white transition-colors hover:bg-violet-700'
                        }
                      >
                        <GlobeIcon className={'h-2.5 w-2.5'} />
                        {'访问'}
                      </a>
                    ) : null}
                  </div>
                </div>
              </div>
            </div>
            {A.length ? (
              <div
                className={
                  'grid grid-cols-2 gap-3 border-t border-dashed border-pink-200 pt-4 text-xs md:grid-cols-4 dark:border-pink-900/60'
                }
              >
                {A.map((S) => (
                  <div
                    key={S.label}
                    className={
                      'min-w-0 space-y-0.5 rounded-xl border border-pink-200 bg-pink-50/60 p-2.5 dark:border-slate-700 dark:bg-slate-800/60'
                    }
                  >
                    <small className={'block font-mono text-[10px] text-slate-400'}>
                      {S.label}
                    </small>
                    <strong
                      className={
                        'block truncate text-xs font-extrabold text-slate-800 dark:text-pink-100'
                      }
                    >
                      {S.value}
                    </strong>
                    <span
                      className={`block truncate font-mono text-[9px] ${S.detail === 'ONLINE' ? 'font-bold text-emerald-500' : 'text-slate-400'}`}
                    >
                      {S.detail}
                    </span>
                  </div>
                ))}
              </div>
            ) : null}
          </section>
          <div className={'grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12'}>
            {x.length ? (
              <section
                className={
                  'relative min-h-[500px] overflow-hidden rounded-[28px_16px_24px_18px] border-2 border-slate-800 bg-white/95 p-5 shadow-[6px_6px_0px_#f472b6] backdrop-blur-md dark:border-pink-300/80 dark:bg-slate-900/95 dark:shadow-[6px_6px_0px_#9d174d] lg:col-span-8'
                }
              >
                <Tape className={'-top-3 left-10 h-5 w-24 bg-pink-300 dark:bg-pink-600'} />
                <div className={'neighbors-bubble-stage'}>
                  <_DynamicElement5 sectors={x} />
                </div>
              </section>
            ) : null}
            <aside
              className={
                'astra-broadcasts relative flex flex-col rounded-[24px_16px_20px_16px] border-2 border-slate-800 bg-white/95 p-5 shadow-[5px_5px_0px_#f472b6] dark:border-pink-300/80 dark:bg-slate-900/95 dark:shadow-[5px_5px_0px_#9d174d] lg:col-span-4'
              }
            >
              <header
                className={
                  'mb-3 flex items-center justify-between border-b-2 border-dashed border-pink-200 pb-2 dark:border-pink-900/60'
                }
              >
                <h2
                  className={
                    'flex items-center gap-2 font-serif text-sm font-black text-slate-800 dark:text-pink-100'
                  }
                >
                  <RadioIcon className={'h-4 w-4 text-rose-500'} />
                  {'邻星广播'}
                </h2>
                <small className={'font-mono text-[10px] text-slate-400'}>{'实时'}</small>
              </header>
              <div className={'astra-broadcast-list max-h-[445px]'}>
                {g.slice(0, 8).map((S, T) => {
                  const P = S.url || S.siteUrl;
                  const Q = S.nodeName || S.siteName || S.source || '邻星';
                  return (
                    <article key={`${S.title}-${T}`} className={'astra-broadcast-item'}>
                      <div className={'astra-broadcast-card'}>
                        <span className={'astra-broadcast-avatar'}>
                          {S.avatar ? (
                            <img
                              src={S.avatar}
                              alt={''}
                              loading={'eager'}
                              referrerPolicy={'no-referrer'}
                            />
                          ) : (
                            <span>{Q.slice(0, 1)}</span>
                          )}
                        </span>
                        <div className={'astra-broadcast-content'}>
                          <h3>{S.title}</h3>
                          <p>{S.description || '收到一则来自邻星网络的新广播。'}</p>
                        </div>
                        <time>{sj(S.publishTime)}</time>
                        <span className={'astra-broadcast-source'}>{Q}</span>
                        {P ? (
                          <span className={'astra-broadcast-actions'}>
                            <a href={P} target={'_blank'} rel={'noreferrer'}>
                              {'接收广播 '}
                              <ArrowUpRightIcon className={'h-3 w-3'} />
                            </a>
                          </span>
                        ) : null}
                      </div>
                    </article>
                  );
                })}
                {g.length ? null : (
                  <p className={'grid flex-1 place-items-center py-12 text-xs text-slate-400'}>
                    {'广播频道暂时安静'}
                  </p>
                )}
              </div>
            </aside>
          </div>
        </React.Fragment>
      ) : (
        <EmptyState
          className={'is-large panel'}
          label={'邻星暂无数据'}
          hint={'AstraHub 同步完成后显示'}
        />
      )}
    </section>
  );
}
const ul = u1.flatMap((n, r) => {
  const u = currentPosts[r % Math.max(currentPosts.length, 1)];
  return u
    ? [
        {
          id: `preview-news-${r}`,
          sourceId: `preview-source-${r}`,
          title: n.title,
          summary: n.summary,
          url: '#',
          publishedAt: new Date(Date.now() - r * 43 * 60 * 1e3).toISOString(),
          blogTitle: n.site,
          blogUrl: '#',
          blogLogo: u.cover,
          nodeName: n.site,
          tags: u.tags.slice(0, 3),
          mentionCount: r % 4,
          sourceSiteCount: 1 + (r % 3),
        },
      ]
    : [];
});
const lo = {
  generatedAt: '',
  refreshedAt: '',
  indexedBlogs: 0,
  indexedFeeds: 0,
  indexedItems: 0,
  total: 0,
  cursor: '',
  nextCursor: '',
  hasMore: !1,
  refreshing: !1,
  items: [],
  page: 1,
  size: 0,
};
const ah = 18;
const no = new Map();
const sh = (n) => {
  const r = Date.parse(n);
  if (!Number.isFinite(r)) return n || '时间未知';
  const u = Math.max(0, Math.floor((Date.now() - r) / 1e3));
  if (u < 60) return '刚刚抵达';
  if (u < 3600) return `${Math.floor(u / 60)} 分钟前`;
  if (u < 86400) return `${Math.floor(u / 3600)} 小时前`;
  if (u < 604800) return `${Math.floor(u / 86400)} 天前`;
  const c = new Date(r);
  return `${c.getMonth() + 1} 月 ${c.getDate()} 日`;
};
const nj = (n) =>
  n
    .replace(/<[^>]+>/g, '')
    .replace(/\s+/g, ' ')
    .trim();
function FriendNewsPage({ runtime: runtime }) {
  const u = themeConfig?.starNewsPage;
  const [c, d] = React.useState('local');
  const [f, x] = React.useState('');
  const [g, b] = React.useState('');
  const [h, N] = React.useState(() =>
    isHalo
      ? lo
      : {
          ...lo,
          items: ul,
          indexedBlogs: new Set(ul.map((ne) => ne.sourceId)).size,
          indexedFeeds: new Set(ul.map((ne) => ne.sourceId)).size,
          indexedItems: ul.length,
          total: ul.length,
          size: ul.length,
        },
  );
  const [v, _] = React.useState(isHalo);
  const [O, B] = React.useState(!1);
  const [k, R] = React.useState(!1);
  const [C, A] = React.useState('');
  const [j, S] = React.useState({});
  const T = React.useRef(null);
  React.useEffect(() => {
    const ne = window.setTimeout(() => b(f.trim()), 280);
    return () => window.clearTimeout(ne);
  }, [f]);
  React.useEffect(() => {
    if (!isHalo) {
      const F = g.toLocaleLowerCase();
      const W = ul.filter(
        (xe) => !F || `${xe.title} ${xe.summary} ${xe.blogTitle}`.toLocaleLowerCase().includes(F),
      );
      N((xe) => ({
        ...xe,
        items: W,
        total: W.length,
        indexedItems: W.length,
      }));
      return;
    }
    const ne = `${c}:${g}`;
    const De = no.get(ne);
    De && N(De);
    const se = new AbortController();
    _(!De);
    R(!1);
    A('');
    $m({
      onlyMyGalaxy: c === 'local',
      query: g,
      pageSize: ah,
      signal: se.signal,
    })
      .then((F) => {
        no.set(ne, F);
        N(F);
        g ||
          S((W) => ({
            ...W,
            [c]: F.total || F.indexedItems || F.items.length,
          }));
      })
      .catch((F) => {
        (F instanceof DOMException && F.name === 'AbortError') ||
          (De || N(lo),
          A('暂时没有收到 AstraHub RSS 资讯，请确认插件已启用、已连接主星并完成资讯同步。'));
      })
      .finally(() => {
        se.signal.aborted || _(!1);
      });
    return () => se.abort();
  }, [g, c]);
  const P = React.useCallback(async () => {
    if (!(O || k || !h.hasMore || !h.nextCursor)) {
      B(!0);
      try {
        const ne = await $m({
          onlyMyGalaxy: c === 'local',
          query: g,
          cursor: h.nextCursor,
          pageSize: ah,
        });
        N((De) => {
          const se = {
            ...ne,
            items: [...De.items, ...ne.items.filter((F) => !De.items.some((W) => W.id === F.id))],
          };
          no.set(`${c}:${g}`, se);
          return se;
        });
        R(!1);
      } catch {
        R(!0);
        A('下一批星讯暂时没有抵达，可以稍后再试。');
      } finally {
        B(!1);
      }
    }
  }, [g, k, O, h.hasMore, h.nextCursor, c]);
  React.useEffect(() => {
    const ne = T.current;
    if (!ne || !h.hasMore || v) return;
    const De = new IntersectionObserver(
      ([se]) => {
        se?.isIntersecting ? k || P() : k && R(!1);
      },
      {
        rootMargin: '240px 0px',
        threshold: 0.01,
      },
    );
    De.observe(ne);
    return () => De.disconnect();
  }, [P, k, v, h.hasMore]);
  const Q = h.refreshedAt ? sh(h.refreshedAt) : '等待同步';
  const M = h.total || h.indexedItems || h.items.length;
  const L =
    h.indexedBlogs || new Set(h.items.map((ne) => ne.sourceId || ne.blogUrl || ne.blogTitle)).size;
  const ee = [
    {
      id: 'local',
      label: '本地友链',
    },
    {
      id: 'network',
      label: '全网资讯',
    },
  ];
  const re = ee.find((ne) => ne.id === c)?.label || '本地友链';
  const pe = (ne) => {
    if (ne === c) return;
    const De = no.get(`${ne}:${g}`);
    d(ne);
    N(De || lo);
    _(!De);
    A('');
  };
  return (
    <section className={'writing-center-page space-y-6 animate-fade-in pb-12'}>
      <header
        className={
          'relative overflow-hidden rounded-[28px_16px_24px_18px] border-2 border-slate-800 bg-white/95 p-6 shadow-[6px_6px_0px_#f472b6] backdrop-blur-md dark:border-pink-300/80 dark:bg-slate-900/95 dark:shadow-[6px_6px_0px_#9d174d] sm:p-8'
        }
      >
        <Tape className={'-top-3 left-10 h-6 w-24 bg-pink-300/90 dark:bg-pink-600/80'} />
        <Tape className={'-top-3 right-12 h-5 w-20 bg-amber-200/90 dark:bg-amber-400/80'} />
        <div
          className={
            'relative z-10 flex flex-col justify-between gap-6 md:flex-row md:items-center'
          }
        >
          <div className={'space-y-2'}>
            <div
              className={
                'inline-flex items-center gap-2 rounded-full border border-slate-800 bg-rose-100 px-3 py-1 text-xs font-extrabold text-rose-600 shadow-[1.5px_1.5px_0px_#000] dark:bg-slate-800 dark:text-pink-300'
              }
            >
              <FishIcon className={'h-3.5 w-3.5 text-amber-500'} />
              <span>{'动态鱼塘 · FISHPOND'}</span>
              <span
                className={
                  'rounded-full border border-slate-800 bg-white px-1.5 font-mono text-[10px] text-slate-800 dark:bg-slate-900 dark:text-pink-200'
                }
              >
                {M}
                {' 条'}
              </span>
            </div>
            <h1
              className={
                'flex items-center gap-3 font-serif text-2xl font-extrabold text-slate-900 dark:text-pink-100 sm:text-3xl'
              }
            >
              <span>{u?.title?.trim() || '鱼塘'}</span>
              <DynamicElement className={'h-7 w-7 animate-spin-slow text-pink-400'} />
            </h1>
            <p className={'max-w-xl text-xs italic text-slate-600 dark:text-slate-300 sm:text-sm'}>
              {u?.description?.trim() ||
                '实时聚合来自友人帐的最新动态与感悟，在同一片水面读见不同星球。'}
            </p>
          </div>
          <span
            className={
              'flex items-center gap-2 rounded-full border-2 border-slate-800 bg-pink-100/90 p-1.5 shadow-[2px_2px_0px_#000] dark:bg-slate-800'
            }
          >
            <b
              className={
                'flex items-center gap-2 rounded-full border border-slate-800 bg-rose-500 px-4 py-2 text-xs font-black text-white shadow-[1.5px_1.5px_0px_#000]'
              }
            >
              <FishIcon className={'h-4 w-4 text-amber-200'} />
              {'鱼塘'}
              <small className={'rounded-full bg-white/30 px-2 py-0.5 font-mono text-[10px]'}>
                {String(M).padStart(2, '0')}
              </small>
            </b>
          </span>
        </div>
      </header>
      <div className={'pond-links-layout links-directory-layout items-start gap-6'}>
        <aside
          className={
            'links-filter-panel relative space-y-4 overflow-hidden rounded-[24px_16px_20px_16px] border-2 border-slate-800 bg-white/95 p-4 shadow-[5px_5px_0px_#f472b6] backdrop-blur-md dark:border-pink-300/80 dark:bg-slate-900/95 dark:shadow-[5px_5px_0px_#9d174d]'
          }
        >
          <Tape className={'-top-2 left-6 h-4 w-16 bg-pink-300/90 dark:bg-pink-600'} />
          <header
            className={
              'flex items-center justify-between border-b-2 border-dashed border-pink-200 pb-3 dark:border-pink-900/60'
            }
          >
            <h3
              className={
                'flex items-center gap-2 font-serif text-sm font-black text-slate-800 dark:text-pink-100'
              }
            >
              <FishIcon className={'h-4 w-4 text-rose-500'} />
              {'浏览来源'}
            </h3>
            <span
              className={
                'rounded-full border border-pink-200 bg-pink-100 px-2 py-0.5 font-mono text-[10px] font-bold text-rose-600 dark:bg-slate-800 dark:text-pink-300'
              }
            >
              {'资讯水域'}
            </span>
          </header>
          <div className={'relative space-y-3 py-2'}>
            <span
              className={
                'absolute bottom-2 left-3 top-2 w-0.5 -translate-x-1/2 rounded-full bg-gradient-to-b from-rose-300 via-pink-400 to-rose-300 dark:from-rose-800 dark:via-pink-600 dark:to-rose-800'
              }
            />
            {ee.map((ne) => {
              const De = c === ne.id;
              const se = j[ne.id];
              return (
                <div key={ne.id} className={'group relative pl-8'}>
                  <span
                    className={`absolute left-3 top-1/2 z-10 grid h-6 w-6 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-2 transition-all ${De ? 'scale-110 border-slate-800 bg-rose-500 text-white shadow-[1.5px_1.5px_0px_#000]' : 'border-slate-600 bg-white text-rose-400 group-hover:border-rose-500 group-hover:bg-pink-50 dark:bg-slate-800 dark:text-pink-300'}`}
                  >
                    <Jt className={'h-3.5 w-3.5'} />
                  </span>
                  <button
                    type={'button'}
                    onClick={() => pe(ne.id)}
                    className={`flex w-full cursor-pointer items-center justify-between gap-2 rounded-xl border px-3 py-2.5 text-left text-xs transition-all ${De ? 'border-slate-800 bg-rose-500 font-black text-white shadow-[2.5px_2.5px_0px_#000]' : 'border-pink-200 bg-pink-50/80 font-bold text-slate-800 hover:translate-x-0.5 hover:bg-pink-100 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-200'}`}
                  >
                    <span className={'truncate font-serif'}>{ne.label}</span>
                    <small
                      className={`rounded-full border px-2 py-0.5 font-mono text-[10px] font-bold ${De ? 'border-white/40 bg-white/20 text-white' : 'border-pink-200 bg-pink-100 text-rose-600 dark:border-slate-600 dark:bg-slate-700 dark:text-pink-300'}`}
                    >
                      {se ?? '—'}
                    </small>
                  </button>
                </div>
              );
            })}
          </div>
        </aside>
        <div className={'min-w-0 space-y-5'}>
          <section
            className={
              'relative rounded-[22px_14px_18px_16px] border-2 border-slate-800 bg-white/95 p-4 shadow-[4px_4px_0px_#000] dark:border-pink-300/80 dark:bg-slate-900/95 dark:shadow-[4px_4px_0px_#9d174d]'
            }
          >
            <div className={'flex flex-col justify-between gap-3 md:flex-row md:items-center'}>
              <span className={'text-[10px] font-bold text-slate-400'}>
                {re}
                {' · '}
                {L}
                {' 个来源 · '}
                {M}
                {' 篇 · '}
                {Q}
              </span>
              <label
                className={
                  'flex min-w-[260px] items-center gap-2 rounded-xl border-2 border-slate-800 bg-pink-50 px-3 py-2 dark:bg-slate-800'
                }
              >
                <SearchIcon className={'h-3.5 w-3.5 text-slate-400'} />
                <input
                  value={f}
                  onChange={(ne) => x(ne.target.value)}
                  placeholder={'搜索标题、摘要或星球...'}
                  className={
                    'min-w-0 flex-1 bg-transparent text-xs font-bold text-slate-800 outline-none dark:text-slate-100'
                  }
                />
              </label>
            </div>
          </section>
          {C ? (
            <div
              className={
                'flex items-center gap-2 rounded-xl border-2 border-rose-300 bg-rose-50 p-3 text-xs font-bold text-rose-600'
              }
            >
              <RefreshCwIcon className={'h-3.5 w-3.5'} />
              {C}
            </div>
          ) : null}
          {v && !h.items.length ? (
            <div className={'grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3'}>
              {[0, 1, 2, 3, 4, 5].map((ne) => (
                <div
                  key={ne}
                  className={
                    'h-40 animate-pulse rounded-[22px_14px_18px_14px] border-2 border-slate-800 bg-pink-50 shadow-[4px_4px_0px_#000] dark:bg-slate-800'
                  }
                />
              ))}
            </div>
          ) : h.items.length ? (
            <div
              className={
                'pond-links-card-grid grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3'
              }
            >
              {h.items.map((ne, De) => (
                <a
                  key={`${ne.id}-${De}`}
                  href={ne.url || ne.blogUrl || '#'}
                  target={'_blank'}
                  rel={'noreferrer'}
                  className={
                    'group relative flex h-[198px] flex-col justify-between gap-2 overflow-hidden rounded-[22px_14px_18px_14px] border-2 border-slate-800 bg-white p-4 shadow-[4px_4px_0px_#000] transition-all duration-300 hover:-translate-y-1 hover:shadow-[6px_6px_0px_#f472b6] dark:border-pink-300/80 dark:bg-slate-900 dark:shadow-[4px_4px_0px_#9d174d]'
                  }
                >
                  <Tape
                    className={`-top-2 left-6 h-4 w-16 ${De % 3 === 0 ? 'bg-pink-300' : De % 3 === 1 ? 'bg-sky-300' : 'bg-amber-200'}`}
                  />
                  <div className={'space-y-2.5'}>
                    <header className={'flex items-center justify-between gap-3'}>
                      <span className={'flex min-w-0 items-center gap-2.5'}>
                        <i
                          className={
                            'grid h-9 w-9 shrink-0 place-items-center overflow-hidden rounded-full border-2 border-slate-800 bg-pink-50 not-italic font-serif text-xs font-black text-rose-500 shadow-[1px_1px_0px_#000]'
                          }
                        >
                          {ne.blogLogo ? (
                            <img
                              src={ne.blogLogo}
                              alt={''}
                              loading={'eager'}
                              referrerPolicy={'no-referrer'}
                              className={'h-full w-full object-cover'}
                            />
                          ) : (
                            ne.blogTitle.slice(0, 1)
                          )}
                        </i>
                        <span className={'min-w-0'}>
                          <strong
                            className={
                              'block truncate text-xs font-black text-slate-900 dark:text-pink-100'
                            }
                          >
                            {ne.blogTitle}
                          </strong>
                          <small className={'font-mono text-[9px] text-slate-400'}>
                            {sh(ne.publishedAt)}
                          </small>
                        </span>
                      </span>
                      <small
                        className={
                          'rounded-lg border border-pink-300 bg-pink-50 px-2 py-0.5 text-[9px] font-black text-rose-500 dark:bg-slate-800'
                        }
                      >
                        {c === 'local' ? '友链' : '全网'}
                      </small>
                    </header>
                    <h2
                      className={
                        'line-clamp-2 font-serif text-sm font-black leading-6 text-slate-900 transition-colors group-hover:text-rose-500 dark:text-pink-100'
                      }
                    >
                      {ne.title}
                    </h2>
                    <p
                      className={
                        'line-clamp-2 text-[11px] leading-5 text-slate-500 dark:text-slate-400'
                      }
                    >
                      {nj(ne.summary) || '这颗星球没有留下摘要，去原文继续阅读。'}
                    </p>
                  </div>
                  <footer
                    className={
                      'flex items-end justify-between gap-2 border-t border-dashed border-pink-200 pt-2 dark:border-pink-900/60'
                    }
                  >
                    <div className={'flex min-w-0 flex-nowrap gap-1 overflow-hidden'}>
                      {ne.tags.slice(0, 2).map((se) => (
                        <span
                          key={se}
                          className={
                            'max-w-20 truncate rounded-md bg-slate-100 px-1.5 py-0.5 text-[9px] font-bold text-slate-500 dark:bg-slate-800'
                          }
                        >
                          {'#'}
                          {se}
                        </span>
                      ))}
                    </div>
                    <b
                      className={
                        'flex shrink-0 items-center gap-1 rounded-lg border-2 border-slate-800 bg-pink-50 px-2 py-1 text-[9px] font-black text-rose-500 transition-colors group-hover:bg-rose-500 group-hover:text-white dark:bg-slate-800'
                      }
                    >
                      {'打开原文 '}
                      <ArrowUpRightIcon className={'h-3 w-3'} />
                    </b>
                  </footer>
                </a>
              ))}
            </div>
          ) : (
            <div
              className={
                'rounded-[24px] border-2 border-slate-800 bg-white p-14 text-center shadow-[5px_5px_0px_#000] dark:bg-slate-900'
              }
            >
              <RssIcon className={'mx-auto mb-3 h-8 w-8 text-rose-400'} />
              <h2 className={'font-serif text-lg font-black'}>{'暂时没有新资讯'}</h2>
              <p className={'mt-1 text-xs text-slate-400'}>
                {g
                  ? '没有找到匹配内容，换个关键词再试试。'
                  : 'AstraHub 完成同步后，新文章会出现在这里。'}
              </p>
            </div>
          )}
          {h.hasMore ? (
            <div
              ref={T}
              role={'status'}
              className={
                'flex items-center justify-center gap-2 py-4 text-xs font-bold text-slate-400'
              }
            >
              {O ? <RefreshCwIcon className={'h-3.5 w-3.5 animate-spin'} /> : null}
              <span>
                {O
                  ? '正在接收下一批资讯...'
                  : k
                    ? '重新滚动到此处即可重试'
                    : '继续下滑，自动加载更多'}
              </span>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
const ij = Ly.map((n, r) => ({
  id: `preview-${r}`,
  name: n.name,
  url: '#',
  logo: currentPosts[n.avatar]?.cover,
  description: n.description,
  category: n.category,
  domain: n.domain,
}));
const lh = (n = '') => n.replace(/\s+/g, ' ').trim();
const FriendVisitDialog = createFriendVisitDialog(React, jsxRuntime);
function LinksPage({ runtime: runtime }) {
  const u = themeConfig?.linksPage;
  const linksApplyHref = themeConfig?.linksApplyEnabled === true;
  const [friendVisitLink, setFriendVisitLink] = React.useState(null);
  const closeFriendVisit = React.useCallback(() => setFriendVisitLink(null), []);
  const [c, d] = React.useState('全部');
  const [f, x] = React.useState('');
  const g = isHalo ? friendLinks : ij;
  const h = ['全部', ...(isHalo ? linkCategories : [...Uy]).filter((v) => v !== '全部')];
  const N = React.useMemo(
    () =>
      g.filter((v) => {
        const _ = c === '全部' || v.category === c;
        const O = f.trim().toLocaleLowerCase();
        return (
          _ && (!O || `${v.name} ${v.description} ${v.domain}`.toLocaleLowerCase().includes(O))
        );
      }),
    [c, g, f],
  );
  return (
    <section className={'writing-center-page links-directory-page space-y-6 pb-12'}>
      {friendVisitLink ? (
        <FriendVisitDialog link={friendVisitLink} onClose={closeFriendVisit} />
      ) : null}
      <header
        className={
          'relative overflow-hidden rounded-[28px_16px_24px_18px] border-2 border-slate-800 bg-white/95 p-6 shadow-[6px_6px_0px_#f472b6] dark:border-pink-300/80 dark:bg-slate-900/95 dark:shadow-[6px_6px_0px_#9d174d] sm:p-8'
        }
      >
        <Tape className={'-top-3 left-10 h-6 w-24 bg-pink-300/90 dark:bg-pink-600/80'} />
        <Tape className={'-top-3 right-12 h-5 w-20 bg-amber-200/90 dark:bg-amber-400/80'} />
        <div
          className={
            'relative z-10 flex flex-col justify-between gap-6 md:flex-row md:items-center'
          }
        >
          <div className={'space-y-2'}>
            <div
              className={
                'inline-flex items-center gap-2 rounded-full border border-slate-800 bg-rose-100 px-3 py-1 text-xs font-extrabold text-rose-600 shadow-[1.5px_1.5px_0px_#000] dark:bg-slate-800 dark:text-pink-300'
              }
            >
              <GlobeIcon className={'h-3.5 w-3.5 text-sky-500'} />
              <span>{'邻星友链 · FRIENDS'}</span>
              <span
                className={
                  'rounded-full border border-slate-800 bg-white px-1.5 font-mono text-[10px] text-slate-800 dark:bg-slate-900 dark:text-pink-200'
                }
              >
                {g.length}
                {' 位'}
              </span>
            </div>
            <h1
              className={
                'flex items-center gap-3 font-serif text-2xl font-extrabold text-slate-900 dark:text-pink-100 sm:text-3xl'
              }
            >
              <span>{u?.title?.trim() || '友链'}</span>
              <DynamicElement className={'h-7 w-7 animate-spin-slow text-pink-400'} />
            </h1>
            <p className={'max-w-xl text-xs italic text-slate-600 dark:text-slate-300 sm:text-sm'}>
              {u?.description?.trim() ||
                '穿梭在星系之间的独立博客朋友们，交流、互关，也交换彼此认真写下的生活。'}
            </p>
          </div>
          <div className={'links-header-actions'}>
            <span
              className={
                'flex items-center gap-2 rounded-full border-2 border-slate-800 bg-pink-100/90 p-1.5 shadow-[2px_2px_0px_#000] dark:bg-slate-800'
              }
            >
              <b
                className={
                  'flex items-center gap-2 rounded-full border border-slate-800 bg-rose-500 px-4 py-2 text-xs font-black text-white shadow-[1.5px_1.5px_0px_#000]'
                }
              >
                <GlobeIcon className={'h-4 w-4 text-sky-200'} />
                {'友链'}
                <small className={'rounded-full bg-white/30 px-2 py-0.5 font-mono text-[10px]'}>
                  {String(g.length).padStart(2, '0')}
                </small>
              </b>
            </span>
            {linksApplyHref ? (
              <span className={'links-apply-shell'}>
                <button
                  type={'button'}
                  onClick={() =>
                    openLinkApplication({
                      theme: themeConfig,
                      site: siteInfo,
                    })
                  }
                  className={'links-apply-button'}
                >
                  <ArrowUpRightIcon className={'h-4 w-4'} aria-hidden={true} />
                  {themeConfig?.linksApplyLabel?.trim() || '\u7533\u8bf7\u53cb\u94fe'}
                </button>
              </span>
            ) : null}
          </div>
        </div>
      </header>
      <div className={'links-directory-layout items-start gap-6'}>
        <aside
          className={
            'links-filter-panel relative space-y-4 overflow-hidden rounded-[24px_16px_20px_16px] border-2 border-slate-800 bg-white/95 p-4 shadow-[5px_5px_0px_#f472b6] dark:border-pink-300/80 dark:bg-slate-900/95 dark:shadow-[5px_5px_0px_#9d174d]'
          }
        >
          <Tape className={'-top-2 left-6 h-4 w-16 bg-pink-300/90 dark:bg-pink-600'} />
          <header
            className={'border-b-2 border-dashed border-pink-200 pb-3 dark:border-pink-900/60'}
          >
            <h3
              className={
                'flex items-center gap-2 font-serif text-sm font-black text-slate-800 dark:text-pink-100'
              }
            >
              <CompassIcon className={'h-4 w-4 text-rose-500'} />
              {'浏览分类'}
            </h3>
          </header>
          <div className={'relative space-y-3 py-2'}>
            <span
              className={
                'absolute bottom-2 left-3 top-2 w-0.5 -translate-x-1/2 rounded-full bg-gradient-to-b from-rose-300 via-pink-400 to-rose-300 dark:from-rose-800 dark:via-pink-600 dark:to-rose-800'
              }
            />
            {h.map((v) => {
              const _ = c === v;
              return (
                <div key={v} className={'group relative pl-8'}>
                  <span
                    className={`absolute left-3 top-1/2 z-10 grid h-6 w-6 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-2 transition-all ${_ ? 'scale-110 border-slate-800 bg-rose-500 text-white shadow-[1.5px_1.5px_0px_#000]' : 'border-slate-600 bg-white text-rose-400 group-hover:border-rose-500 group-hover:bg-pink-50 dark:bg-slate-800 dark:text-pink-300'}`}
                  >
                    <Jt className={'h-3.5 w-3.5'} />
                  </span>
                  <button
                    type={'button'}
                    onClick={() => d(v)}
                    className={`flex w-full cursor-pointer items-center rounded-xl border px-3 py-2 text-left text-[10px] leading-4 transition-all ${_ ? 'border-slate-800 bg-rose-500 font-black text-white shadow-[2.5px_2.5px_0px_#000]' : 'border-pink-200 bg-pink-50/80 font-bold text-slate-800 hover:translate-x-0.5 hover:bg-pink-100 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-200'}`}
                  >
                    <span className={'truncate font-serif'}>{v}</span>
                  </button>
                </div>
              );
            })}
          </div>
        </aside>
        <div className={'min-w-0 space-y-6'}>
          <section
            className={
              'flex flex-wrap items-center justify-between gap-3 rounded-[22px_14px_18px_16px] border-2 border-slate-800 bg-white/95 p-4 shadow-[4px_4px_0px_#000] dark:border-pink-300/80 dark:bg-slate-900/95 dark:shadow-[4px_4px_0px_#9d174d]'
            }
          >
            <div className={'flex items-center gap-2'}>
              <span
                className={
                  'rounded-xl border border-pink-300 bg-pink-100 px-3 py-1 text-xs font-black text-rose-600 dark:bg-slate-800 dark:text-pink-300'
                }
              >
                {'当前分类：'}
                {c}
              </span>
              <span className={'font-mono text-xs font-bold text-slate-500 dark:text-slate-400'}>
                {'共 '}
                {N.length}
                {' 个节点'}
              </span>
            </div>
            <label className={'relative min-w-[240px] flex-1 sm:flex-none'}>
              <SearchIcon
                className={'absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400'}
              />
              <input
                value={f}
                onChange={(v) => x(v.target.value)}
                className={
                  'w-full rounded-xl border-2 border-slate-800 bg-pink-50/70 py-1.5 pl-8 pr-3 text-xs font-medium text-slate-800 outline-none focus:border-rose-500 dark:bg-slate-800 dark:text-slate-100'
                }
                placeholder={'搜索友链名称 / 域名...'}
              />
            </label>
          </section>
          <div className={'links-cards-grid'}>
            {N.map((v, _) => (
              <article
                key={v.id}
                className={
                  'group relative flex min-h-[138px] flex-col justify-between gap-3 overflow-hidden rounded-[22px_14px_18px_14px] border-2 border-slate-800 bg-white p-3.5 shadow-[4px_4px_0px_#000] transition-all duration-300 hover:-translate-y-1 hover:shadow-[6px_6px_0px_#f472b6] dark:border-pink-300/80 dark:bg-slate-900 dark:shadow-[4px_4px_0px_#9d174d]'
                }
              >
                <a
                  href={friendVisitTarget(v)?.href}
                  className={'links-card-hit'}
                  aria-label={`访问 ${v.name}`}
                  aria-haspopup={'dialog'}
                  onClick={(event) => {
                    event.preventDefault();
                    if (friendVisitTarget(v)) setFriendVisitLink(v);
                  }}
                />
                <img
                  key={`${v.id}-${v.logo || v.name}`}
                  {...friendAvatarProps(v, {
                    decorative: true,
                  })}
                  className={'links-card-avatar-echo'}
                />
                <Tape
                  className={`-top-2 left-4 h-3 w-12 ${_ % 3 === 0 ? 'bg-pink-300' : _ % 3 === 1 ? 'bg-sky-300' : 'bg-amber-200'}`}
                />
                <div className={'links-card-content flex items-start gap-3 pt-1'}>
                  <span
                    className={
                      'grid h-11 w-11 shrink-0 place-items-center overflow-hidden rounded-full border-2 border-slate-800 bg-pink-50 font-serif text-lg font-black text-rose-500 shadow-[1px_1px_0px_#000] transition-transform duration-300 group-hover:scale-110'
                    }
                  >
                    <img {...friendAvatarProps(v)} className={'h-full w-full object-cover'} />
                  </span>
                  <div className={'min-w-0 flex-1'}>
                    <span className={'flex items-start justify-between gap-1'}>
                      <h2
                        className={
                          'truncate text-xs font-extrabold text-slate-900 transition-colors group-hover:text-rose-500 dark:text-pink-100'
                        }
                      >
                        {v.name}
                      </h2>
                      <small
                        className={
                          'shrink-0 rounded-md border border-pink-200 bg-pink-100 px-1.5 py-0.5 text-[9px] font-bold text-pink-600 dark:bg-slate-800 dark:text-pink-300'
                        }
                      >
                        {v.category || '邻星'}
                      </small>
                    </span>
                    <p
                      className={
                        'mt-1 line-clamp-2 font-serif text-[10px] italic leading-4 text-slate-500 dark:text-slate-400'
                      }
                      title={lh(v.description)}
                    >
                      {lh(v.description) || '这颗星球正在认真写字。'}
                    </p>
                  </div>
                </div>
                <footer
                  className={
                    'links-card-footer flex min-h-9 items-center justify-between gap-2 border-t border-dashed border-pink-200 pt-2 text-[10px] dark:border-pink-900/60'
                  }
                >
                  <span
                    className={'min-w-0 flex-1 truncate font-mono text-[9px] text-slate-400'}
                    title={v.domain || v.url}
                  >
                    {v.domain || v.url}
                  </span>
                  <span
                    aria-hidden={true}
                    className={
                      'links-card-arrow grid h-6 w-6 shrink-0 place-items-center rounded-full border border-slate-800 bg-pink-100 text-rose-500 dark:bg-slate-800'
                    }
                  >
                    <ArrowUpRightIcon className={'h-3 w-3'} />
                  </span>
                </footer>
              </article>
            ))}
            {N.length ? null : (
              <div className={'col-span-full'}>
                <EmptyState
                  className={'is-large panel'}
                  label={'暂无友链数据'}
                  hint={'链接插件添加站点后会自动显示'}
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
const cj = () => {
  if (typeof window > 'u') return new Set();
  try {
    const n = JSON.parse(window.localStorage.getItem('halo.upvoted.comments') || '[]');
    return new Set(Array.isArray(n) ? n.map(String) : []);
  } catch {
    return new Set();
  }
};
function _DynamicElement6({ messages: messages }) {
  const r = themeConfig?.siteSignature?.trim() || siteInfo?.title?.trim() || '';
  const [u, c] = React.useState(cj);
  const [d, f] = React.useState({});
  const [x, g] = React.useState(null);
  const b = async (h) => {
    const N = String(h.id);
    if (!(u.has(N) || x === N)) {
      g(N);
      try {
        const v = await fetch('/apis/api.halo.run/v1alpha1/trackers/upvote', {
          method: 'POST',
          credentials: 'same-origin',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            name: N,
            plural: 'comments',
            group: 'content.halo.run',
          }),
        });
        if (!v.ok) throw new Error(`Comment upvote failed (${v.status})`);
        const _ = new Set(u).add(N);
        c(_);
        f((O) => ({
          ...O,
          [N]: (O[N] ?? h.upvoteCount ?? 0) + 1,
        }));
        window.localStorage.setItem('halo.upvoted.comments', JSON.stringify([..._]));
      } catch {
      } finally {
        g(null);
      }
    }
  };
  return (
    <section className={'message-danmaku'} aria-label={'留言弹幕'}>
      {r ? (
        <span className={'message-danmaku-watermark'} aria-hidden={'true'}>
          {r}
        </span>
      ) : null}
      <div className={'message-danmaku-canvas'}>
        {messages.map((h, N) => (
          <article
            key={h.id}
            className={'message-danmaku-item'}
            style={{
              '--track': N % 6,
              '--delay': `${N * -3.1}s`,
              '--duration': `${17 + (N % 4)}s`,
            }}
          >
            {h.avatar ? (
              <span className={'message-danmaku-avatar'}>
                <img
                  src={h.avatar}
                  alt={''}
                  loading={'eager'}
                  decoding={'async'}
                  referrerPolicy={'no-referrer'}
                  onError={(v) => {
                    v.currentTarget.parentElement?.remove();
                  }}
                />
              </span>
            ) : null}
            <strong>{h.author}</strong>
            <span className={'message-danmaku-content'}>{h.content}</span>
            <button
              className={
                u.has(String(h.id)) ? 'message-danmaku-like active' : 'message-danmaku-like'
              }
              type={'button'}
              aria-label={`点赞 ${h.author} 的留言`}
              aria-pressed={u.has(String(h.id))}
              disabled={u.has(String(h.id)) || x === String(h.id)}
              onClick={() => {
                b(h);
              }}
            >
              <HeartIcon size={11} fill={u.has(String(h.id)) ? 'currentColor' : 'none'} />
              <span>{d[String(h.id)] ?? h.upvoteCount ?? 0}</span>
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}
const dj = (n = '') =>
  n
    .replace(/<[^>]*>/g, '')
    .replace(/\s+/g, ' ')
    .trim();
function fj(n) {
  const r = dj(n.spec?.content);
  if (!r) return null;
  const u = n.owner?.displayName || n.owner?.name || '匿名';
  const c = n.spec?.creationTime || n.metadata?.creationTimestamp;
  const d = c ? new Date(c) : null;
  return {
    id: n.metadata?.name || `${u}-${c || r}`,
    author: u,
    content: r,
    date:
      d && !Number.isNaN(d.getTime())
        ? `${String(d.getMonth() + 1).padStart(2, '0')} · ${String(d.getDate()).padStart(2, '0')}`
        : '',
    avatar: commentAuthorInfo(n.owner, n.spec?.owner),
    upvoteCount: Number(n.stats?.upvote ?? 0),
  };
}
async function nh(n, r, u) {
  const c = new URLSearchParams({
    group: 'content.halo.run',
    kind: 'SinglePage',
    name: n,
    page: String(r),
    size: '100',
    version: 'v1alpha1',
    withReplies: 'false',
  });
  const d = await fetch(`/apis/api.halo.run/v1alpha1/comments?${c}`, {
    signal: u,
  });
  if (!d.ok) throw new Error(`Guestbook comments ${d.status}`);
  return d.json();
}
function pj(n) {
  const [r, u] = React.useState([]);
  React.useEffect(() => {
    if (!n) return;
    const c = new AbortController();
    (async () => {
      try {
        const f = await nh(n, 1, c.signal);
        const x = Math.max(1, f.totalPages ?? 1);
        const g =
          x > 1
            ? await Promise.all(
                Array.from(
                  {
                    length: x - 1,
                  },
                  (h, N) => nh(n, N + 2, c.signal),
                ),
              )
            : [];
        const b = [f, ...g]
          .flatMap((h) => h.items ?? [])
          .map(fj)
          .filter((h) => !!h);
        u(b);
      } catch (f) {
        if (f instanceof DOMException && f.name === 'AbortError') return;
        u([]);
      }
    })();
    return () => c.abort();
  }, [n]);
  return r;
}
function GuestbookPage({ runtime: runtime }) {
  const u = themeConfig?.guestbookPage;
  const c = !isHalo || pageAllowsComments();
  const {
    guestbookDraft: guestbookDraft,
    setGuestbookDraft: setGuestbookDraft,
    guestbookNickname: guestbookNickname,
    setGuestbookNickname: setGuestbookNickname,
    guestbookMessages: guestbookMessages,
    submitGuestbookNote: submitGuestbookNote,
  } = runtime;
  const N = pj(isHalo ? pageSubjectName : void 0);
  const v = isHalo ? N : guestbookMessages;
  const _ = new Set(v.map((B) => B.author)).size;
  const O = React.useRef(null);
  React.useEffect(() => {
    if (!isHalo || !O.current) return;
    const B = O.current;
    let k = 0;
    const restore = mountGuestbookComments(B);
    const A = () => {
      const T = O.current?.querySelector('comment-widget')?.shadowRoot;
      if (!T) return !1;
      if (!T.getElementById('serenity-guestbook-comment-fix')) {
        const P = document.createElement('style');
        P.id = 'serenity-guestbook-comment-fix';
        P.textContent =
          '@media (max-width: 620px) { input, textarea, [contenteditable="true"] { font-size: 16px !important; } }';
        T.appendChild(P);
      }
      return !0;
    };
    const j = window.setInterval(() => {
      k += 1;
      (A() || k >= 100) && window.clearInterval(j);
    }, 100);
    return () => {
      window.clearInterval(j);
      restore?.();
    };
  }, []);
  return (
    <section className={'writing-center-page space-y-6 animate-fade-in pb-12'}>
      <header
        className={
          'relative overflow-hidden rounded-[28px_16px_24px_18px] border-2 border-slate-800 bg-white/95 p-6 shadow-[6px_6px_0px_#f472b6] backdrop-blur-md dark:border-pink-300/80 dark:bg-slate-900/95 dark:shadow-[6px_6px_0px_#9d174d] sm:p-8'
        }
      >
        <Tape className={'-top-3 left-10 h-6 w-24 bg-pink-300/90 dark:bg-pink-600/80'} />
        <Tape className={'-top-3 right-12 h-5 w-20 bg-amber-200/90 dark:bg-amber-400/80'} />
        <div
          className={
            'relative z-10 flex flex-col justify-between gap-6 md:flex-row md:items-center'
          }
        >
          <div className={'space-y-2'}>
            <div
              className={
                'inline-flex items-center gap-2 rounded-full border border-slate-800 bg-rose-100 px-3 py-1 text-xs font-extrabold text-rose-600 shadow-[1.5px_1.5px_0px_#000] dark:bg-slate-800 dark:text-pink-300'
              }
            >
              <MessageSquareIcon className={'h-3.5 w-3.5 text-pink-500'} />
              <span>{'留言木屋 · GUESTBOOK'}</span>
              <span
                className={
                  'rounded-full border border-slate-800 bg-white px-1.5 font-mono text-[10px] text-slate-800 dark:bg-slate-900 dark:text-pink-200'
                }
              >
                {v.length}
                {' 条'}
              </span>
            </div>
            <h1
              className={
                'flex items-center gap-3 font-serif text-2xl font-extrabold text-slate-900 dark:text-pink-100 sm:text-3xl'
              }
            >
              <span>{u?.title?.trim() || '留言'}</span>
              <DynamicElement className={'h-7 w-7 animate-spin-slow text-pink-400'} />
            </h1>
            <p className={'max-w-xl text-xs italic text-slate-600 dark:text-slate-300 sm:text-sm'}>
              {u?.description?.trim() ||
                '欢迎来到小木屋，留下一句话、一个脚印，或一份路过此处的温柔。'}
            </p>
          </div>
          <span
            className={
              'flex items-center gap-2 rounded-full border-2 border-slate-800 bg-pink-100/90 p-1.5 shadow-[2px_2px_0px_#000] dark:bg-slate-800'
            }
          >
            <b
              className={
                'flex items-center gap-2 rounded-full border border-slate-800 bg-rose-500 px-4 py-2 text-xs font-black text-white shadow-[1.5px_1.5px_0px_#000]'
              }
            >
              <MessageSquareIcon className={'h-4 w-4 text-pink-200'} />
              {'留言'}
              <small className={'rounded-full bg-white/30 px-2 py-0.5 font-mono text-[10px]'}>
                {String(_).padStart(2, '0')}
                {' 位'}
              </small>
            </b>
          </span>
        </div>
      </header>
      <section
        className={
          'relative flex min-h-[380px] flex-col justify-between overflow-hidden rounded-[32px] border-2 border-slate-800 bg-[#fbf5f5] p-6 shadow-[6px_6px_0px_#f472b6] dark:border-pink-300/80 dark:bg-slate-900/90 dark:shadow-[6px_6px_0px_#9d174d] sm:min-h-[420px] sm:p-8'
        }
      >
        <Tape className={'-top-3 left-10 h-6 w-28 bg-pink-300/90 dark:bg-pink-600/80'} />
        <Tape className={'-top-3 right-12 h-5 w-24 bg-amber-200/90 dark:bg-amber-400/80'} />
        <div
          className={
            'mb-3 flex flex-wrap items-center justify-between gap-3 border-b border-pink-200/70 pb-4 dark:border-slate-800'
          }
        >
          <div className={'flex items-center gap-3'}>
            <span
              className={
                'grid h-10 w-10 place-items-center rounded-2xl border-2 border-slate-800 bg-rose-500 text-white shadow-[2px_2px_0px_#000]'
              }
            >
              <RadioIcon className={'h-5 w-5'} />
            </span>
            <span>
              <h2 className={'font-serif text-xl font-black text-slate-900 dark:text-pink-100'}>
                {'留言弹幕墙'}
              </h2>
              <p className={'text-xs text-slate-500 dark:text-slate-400'}>
                {'每句问候都会从这间小木屋轻轻飘过。'}
              </p>
            </span>
          </div>
          <span
            className={
              'rounded-full border-2 border-slate-800 bg-white px-3 py-1 text-xs font-black text-rose-500 shadow-[1px_1px_0px_#000] dark:bg-slate-800'
            }
          >
            <i className={'mr-1 inline-block h-2 w-2 rounded-full bg-emerald-500'} />
            {'LIVE · '}
            {v.length}
          </span>
        </div>
        <div className={'relative z-10 py-2'}>
          <_DynamicElement6 messages={v} />
        </div>
        <span
          className={
            'pointer-events-none absolute bottom-3 right-7 select-none font-serif text-7xl font-black tracking-widest text-rose-950/[0.04] dark:text-pink-100/[0.04] sm:text-9xl'
          }
        >
          {'Wangxinyang'}
        </span>
      </section>
      {c ? (
        <section
          className={'article-comments message-comment-panel guestbook-comment-panel'}
          aria-label={'留言评论区'}
        >
          <header>
            <span>
              <MessageCircleIcon size={15} />
              <strong>{'写下留言'}</strong>
            </span>
            <small>
              {'共 '}
              {v.length}
              {' 条'}
            </small>
          </header>
          {isHalo ? (
            <div className={'halo-comment-host'} ref={O} suppressHydrationWarning={!0} />
          ) : (
            <React.Fragment>
              <form className={'message-comment-form'} onSubmit={submitGuestbookNote}>
                <div className={'message-comment-editor'}>
                  <textarea
                    value={guestbookDraft}
                    onChange={(B) => setGuestbookDraft(B.target.value.slice(0, 500))}
                    placeholder={'写下此刻想起的人，或一句没来得及说的话...'}
                    aria-label={'留言内容'}
                  />
                  <div className={'message-comment-meta'}>
                    <input
                      value={guestbookNickname}
                      onChange={(B) => setGuestbookNickname(B.target.value.slice(0, 20))}
                      placeholder={'昵称'}
                      aria-label={'留言昵称'}
                    />
                    <input type={'email'} placeholder={'邮箱'} aria-label={'邮箱'} />
                    <input placeholder={'个人主页'} aria-label={'个人主页'} />
                    <span>
                      {guestbookDraft.length}
                      {'/500'}
                    </span>
                    <button type={'submit'} disabled={!guestbookDraft.trim()}>
                      <SendIcon size={12} />
                      {'发布留言'}
                    </button>
                  </div>
                </div>
              </form>
              <div className={'message-comment-list'}>
                {guestbookMessages.map((B) => (
                  <article key={B.id}>
                    <div>
                      <header>
                        <strong>{B.author}</strong>
                        <time>{B.date}</time>
                      </header>
                      <p>{B.content}</p>
                      <button type={'button'}>{'回复'}</button>
                    </div>
                  </article>
                ))}
              </div>
            </React.Fragment>
          )}
        </section>
      ) : null}
    </section>
  );
}
const _t = (n) => (n && typeof n == 'object' && !Array.isArray(n) ? n : {});
const mr = (n) => (Array.isArray(n) ? n : []);
const ra = (n, r = '') => (typeof n == 'string' ? n : r);
const Rt = (n, r = 0) => {
  const u = typeof n == 'number' ? n : Number(n);
  return Number.isFinite(u) ? u : r;
};
const hj = {
  0: '离线',
  1: '在线',
  2: '忙碌',
  3: '离开',
  4: '打盹',
  5: '想交易',
  6: '想游戏',
};
const gd = (n) => {
  if (n <= 0) return '尚未游玩';
  if (n < 60) return `${Math.round(n)} 分钟`;
  const r = n / 60;
  return `${r >= 100 ? Math.round(r) : r.toFixed(1).replace(/\.0$/, '')}h`;
};
const yd = (n, r = !1) => {
  if (!n) return '未知';
  const u = new Date(n * 1e3);
  return Number.isNaN(u.getTime())
    ? '未知'
    : new Intl.DateTimeFormat(
        'zh-CN',
        r
          ? {
              month: '2-digit',
              day: '2-digit',
              hour: '2-digit',
              minute: '2-digit',
              hour12: !1,
            }
          : {
              year: 'numeric',
              month: '2-digit',
              day: '2-digit',
            },
      )
        .format(u)
        .replaceAll('/', '-');
};
async function fetchProfileSteam(n) {
  return serenityFetchSteamProfile(n, {
    stats: themeConfig?.profileSteamShowStats ?? true,
    badges: themeConfig?.profileSteamShowBadges ?? true,
    achievements: themeConfig?.profileSteamShowAchievements ?? true,
  });
}
const defaultProfileMilestones = [
  {
    type: 'site',
    time: '2026.03',
    title: '从好奇到第一篇博文',
    description: '购入服务器与域名，借助 AI 搭起博客，写下第一篇博文。',
  },
  {
    type: 'journey',
    time: '2026.04',
    title: '与 Halo 初次相遇',
    description: '启用 Serenity-Grace 主题，让小站拥有喜欢的模样。',
  },
  {
    type: 'journey',
    time: '2026.05',
    title: '在交流中结识友邻',
    description: '加入 Halo 主题群学习分享，让一条条友链连接彼此。',
  },
  {
    type: 'journey',
    time: '2026.06',
    title: '第一款插件上架',
    description: '借助 AI 开发 Floating Particles，首次上架 Halo 商城。',
  },
  {
    type: 'journey',
    time: '2026.09',
    title: '第二款插件上架',
    description: '开发动漫展示架插件，把对动漫的热爱带到 Halo 商城。',
  },
  {
    type: 'journey',
    time: '2026.12',
    title: '开发主题 Nuonuo',
    description: '开发软糯手账风主题 Nuonuo，完善页面与交互，计划上架 Halo 商城。',
  },
];
const unwrapMilestone = (n) => ('realNode' in n && n.realNode ? n.realNode : n);
const defaultProfileStats = [
  {
    value: '06',
    label: '年开发',
  },
  {
    value: '03',
    label: '年写作',
  },
  {
    value: '36',
    label: '篇记录',
  },
];
function MilestoneTimeline({ entries: entries, range: range, title: title }) {
  const banner =
    themeConfig?.profileTimelineBanner?.realNode ?? themeConfig?.profileTimelineBanner ?? {};
  const c = Math.max(1050, entries.length * 175);
  return (
    <section
      className={
        'about-milestone-section relative space-y-8 overflow-hidden rounded-[28px_20px_24px_18px] border-2 border-slate-800 bg-white/95 p-6 shadow-[6px_6px_0px_#f472b6] backdrop-blur-md dark:border-pink-300/80 dark:bg-slate-900/95 dark:shadow-[6px_6px_0px_#9d174d] sm:p-8'
      }
    >
      <Tape className={'-top-3 left-1/3 z-10 h-6 w-32 bg-pink-300/90 dark:bg-pink-600/80'} />
      <header
        className={
          'flex flex-wrap items-center justify-between gap-4 border-b border-pink-200/80 pb-5 dark:border-slate-800'
        }
      >
        <div className={'space-y-1'}>
          <span
            className={
              'inline-flex items-center gap-1.5 rounded-full border border-pink-300 bg-rose-100 px-2.5 py-0.5 text-[11px] font-bold text-rose-600 dark:bg-slate-800 dark:text-pink-300'
            }
          >
            <SparklesIcon className={'h-3.5 w-3.5 text-rose-500'} />
            {'MILESTONES · 历程纪事'}
          </span>
          <h2 className={'font-serif text-2xl font-black text-slate-900 dark:text-pink-100'}>
            {title}
          </h2>
        </div>
        {range ? (
          <span
            className={
              'rounded-xl border border-slate-800 bg-pink-50 px-3 py-1.5 font-mono text-xs font-bold text-slate-700 shadow-[1.5px_1.5px_0px_#000] dark:bg-slate-800 dark:text-slate-200'
            }
          >
            {range}
          </span>
        ) : null}
      </header>
      <div
        className={
          'about-milestone-banner relative flex min-h-[220px] items-end overflow-hidden rounded-2xl border-2 border-slate-800 p-6 shadow-md'
        }
      >
        <img
          src={banner.bannerImage?.trim() || '/themes/theme-nuonuo/assets/default-wallpaper.webp'}
          alt={''}
          className={'absolute inset-0 h-full w-full object-cover'}
          loading={'eager'}
          decoding={'async'}
        />
        <span
          className={
            'absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/40 to-transparent'
          }
        />
        <div className={'relative z-10 space-y-1 text-white'}>
          <span
            className={
              'inline-flex rounded-full bg-rose-500 px-2.5 py-0.5 font-mono text-[10px] font-bold text-white'
            }
          >
            {banner.bannerLabel ?? 'JOURNEY LANDSCAPE'}
          </span>
          <h3 className={'font-serif text-lg font-black'}>
            {banner.bannerTitle ?? '数字花园的生长脚步'}
          </h3>
          <p className={'max-w-xl font-serif text-xs text-slate-200'}>
            {banner.bannerDescription ??
              '记录从零到一的每一个关键节点，用代码搭建小木屋，用文字种下向日葵。'}
          </p>
        </div>
      </div>
      <div className={'custom-scrollbar relative overflow-x-auto py-8'}>
        <div
          className={'relative px-6 py-4'}
          style={{
            minWidth: c,
          }}
        >
          <span
            className={
              'absolute left-6 right-6 top-1/2 z-0 h-1 -translate-y-1/2 rounded-full bg-gradient-to-r from-rose-300 via-pink-400 to-rose-300 shadow-sm dark:from-rose-800 dark:via-pink-600 dark:to-rose-800'
            }
          />
          <div
            className={'relative z-10 grid gap-6'}
            style={{
              gridTemplateColumns: `repeat(${entries.length}, minmax(150px, 1fr))`,
            }}
          >
            {entries.map((d, f) => {
              const x = f % 2 === 0;
              const g = (
                <article
                  className={`about-milestone-card relative space-y-2 rounded-[22px_14px_18px_16px] border-2 border-slate-800 bg-pink-50/90 p-4 shadow-[4px_4px_0px_#000] transition-all duration-300 group-hover:border-rose-500 dark:border-pink-300/70 dark:bg-slate-800/90 dark:shadow-[4px_4px_0px_#9d174d] ${x ? 'hover:-translate-y-1' : 'hover:translate-y-1'}`}
                >
                  <div className={'flex flex-wrap items-center gap-1.5'}>
                    <time
                      className={
                        'rounded-full border border-slate-800 bg-rose-500 px-2.5 py-0.5 font-mono text-xs font-black text-white shadow-xs'
                      }
                    >
                      {d.time}
                    </time>
                    <span
                      className={
                        'rounded-lg border border-pink-200 bg-pink-100 px-1.5 py-0.5 font-mono text-[9px] font-bold text-rose-700 dark:bg-slate-700 dark:text-pink-300'
                      }
                    >
                      {d.tag}
                    </span>
                  </div>
                  <h4 className={'font-serif text-xs font-black text-slate-900 dark:text-pink-100'}>
                    {d.title}
                  </h4>
                  {d.description ? (
                    <p
                      className={
                        'font-serif text-[11px] leading-relaxed text-slate-600 dark:text-slate-300'
                      }
                    >
                      {d.description}
                    </p>
                  ) : null}
                </article>
              );
              return (
                <div
                  key={`${d.time}-${d.title}-${f}`}
                  className={
                    'about-milestone-node group relative flex min-h-[360px] flex-col items-center'
                  }
                >
                  <div
                    className={`flex h-1/2 w-full flex-col justify-end pb-5 ${x ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
                  >
                    {x ? g : null}
                  </div>
                  <div className={'timeline-paw-node is-large z-20 my-auto shrink-0'}>
                    <Jt className={'timeline-paw-icon'} />
                  </div>
                  <div
                    className={`flex h-1/2 w-full flex-col justify-start pt-5 ${x ? 'pointer-events-none opacity-0' : 'opacity-100'}`}
                  >
                    {x ? null : g}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
const aboutTagList = (value) =>
  typeof value === 'string'
    ? [
        ...new Set(
          value
            .split(/[,，\n]/)
            .map((tag) => tag.trim())
            .filter(Boolean),
        ),
      ]
    : [];
function AboutPage({ runtime: runtime }) {
  const identity =
    themeConfig?.profileIdentityCard?.realNode ?? themeConfig?.profileIdentityCard ?? {};
  const [r, u] = React.useState(null);
  const [c, d] = React.useState('');
  const f = themeConfig?.profileShowSteam ?? !0;
  React.useEffect(() => {
    if (!isHalo || !f) return;
    const ae = new AbortController();
    d('');
    fetchProfileSteam(ae.signal)
      .then(u)
      .catch((D) => {
        ae.signal.aborted || d(D instanceof Error ? D.message : 'Steam 游戏库暂时无法读取');
      });
    return () => ae.abort();
  }, [f]);
  const x = f && isHalo && !r && !c;
  const g = (themeConfig?.profileTimelineItems ?? []).flatMap((ae) => {
    const D = unwrapMilestone(ae);
    const X = D.time?.trim();
    const ie = D.title?.trim();
    return !X || !ie
      ? []
      : [
          {
            type: D.type === 'site' ? 'site' : 'journey',
            time: X,
            title: ie,
            description: D.description?.trim() || '',
          },
        ];
  });
  const b = isHalo
    ? Array.isArray(themeConfig?.profileTimelineItems)
      ? g
      : [...defaultProfileMilestones]
    : [...defaultProfileMilestones];
  const h =
    themeConfig?.profileName?.trim() || siteInfo?.title?.trim() || (isHalo ? '' : 'Wangxinyang');
  const N = themeAssetUrl(
    themeConfig?.profileAvatar?.trim() || '/themes/theme-nuonuo/assets/theme-logo.webp',
  );
  const v = themeConfig?.profileLocation?.trim() || '';
  const _ = themeConfig?.profileNoteBackground?.trim() || '';
  const O = themeConfig?.profileNoteLabel?.trim() || (isHalo ? '' : 'PERSONAL NOTE');
  const B = themeConfig?.profileNoteYear?.trim() || (isHalo ? '' : '2026');
  const k = themeConfig?.profileNoteTitleLine1?.trim() || (isHalo ? '' : '把复杂的事情写清楚，');
  const R = themeConfig?.profileNoteTitleLine2?.trim() || (isHalo ? '' : '把细小的感受留下来。');
  const C =
    themeConfig?.profileNoteDescription?.trim() ||
    (isHalo ? '' : '我喜欢构建能够长期运行的系统，也相信清晰本身就是一种体贴。');
  const A = (themeConfig?.profileStats ?? []).flatMap((ae) => {
    const D = unwrapMilestone(ae);
    const X = D.value?.trim();
    const ie = D.label?.trim();
    return X && ie
      ? [
          {
            value: X,
            label: ie,
          },
        ]
      : [];
  });
  const j = isHalo ? A : [...defaultProfileStats];
  const S = themeConfig?.profilePageTitle?.trim() || '关于我';
  const T =
    themeConfig?.profileIntro?.trim() ||
    (isHalo ? '' : '一路走来，代码教会我清楚，生活教会我珍惜。');
  const P = (themeConfig?.profileRole?.trim() || (isHalo ? '' : '独立开发者'))
    .split(/[,，]/)
    .map((ae) => ae.trim())
    .filter(Boolean);
  themeConfig?.siteSignature?.trim() || siteInfo?.title?.trim();
  const Q = themeConfig?.profileSteamTitle?.trim() || '游戏库';
  const M = themeConfig?.profileSteamEyebrow?.trim() || 'STEAM · RECENT';
  const L = themeConfig?.profileSteamShowStats ?? !0;
  const ee = themeConfig?.profileSteamShowFriends ?? !0;
  const re = themeConfig?.profileSteamShowBadges ?? !0;
  const pe = themeConfig?.profileSteamShowAchievements ?? !0;
  const ne = themeConfig?.profileSteamShowGameLibrary ?? !0;
  const De = themeConfig?.profileTimelineTitle?.trim() || '沿途节点与建站年表';
  const se = socialLinksFor(themeConfig?.socialLinks);
  const F = b
    .map((ae) => ({
      time: ae.time,
      title: ae.title,
      description: ae.description,
      tag: ae.type === 'site' ? '建站 · SITE' : '沿途 · JOURNEY',
    }))
    .sort((ae, D) => {
      const X = ae.time.match(/\d+/g)?.map(Number) ?? [];
      const ie = D.time.match(/\d+/g)?.map(Number) ?? [];
      return (X[0] ?? 0) - (ie[0] ?? 0) || (X[1] ?? 0) - (ie[1] ?? 0);
    });
  const W = F.flatMap((ae) => ae.time.match(/\d{4}/)?.[0] ?? [])
    .map(Number)
    .filter(Number.isFinite);
  const xe = W.length
    ? `${Math.min(...W)}${Math.min(...W) !== Math.max(...W) ? ` — ${Math.max(...W)}` : ''}`
    : '';
  const ke = j.length
    ? j
    : [
        {
          value: String(b.filter((ae) => ae.type === 'journey').length).padStart(2, '0'),
          label: '个历程',
        },
        {
          value: String(b.filter((ae) => ae.type === 'site').length).padStart(2, '0'),
          label: '条站史',
        },
      ];
  return (
    <section className={'writing-center-page space-y-8 animate-fade-in pb-16'}>
      <header
        className={
          'relative overflow-hidden rounded-[28px_16px_24px_18px] border-2 border-slate-800 bg-white/95 p-6 shadow-[6px_6px_0px_#f472b6] backdrop-blur-md dark:border-pink-300/80 dark:bg-slate-900/95 dark:shadow-[6px_6px_0px_#9d174d] sm:p-8'
        }
      >
        <Tape className={'-top-3 left-10 h-6 w-24 bg-pink-300/90 dark:bg-pink-600/80'} />
        <Tape className={'-top-3 right-12 h-5 w-20 bg-amber-200/90 dark:bg-amber-400/80'} />
        <div
          className={
            'relative z-10 flex flex-col justify-between gap-6 md:flex-row md:items-center'
          }
        >
          <div className={'space-y-2'}>
            <div
              className={
                'inline-flex items-center gap-2 rounded-full border border-slate-800 bg-rose-100 px-3 py-1 text-xs font-extrabold text-rose-600 shadow-[1.5px_1.5px_0px_#000] dark:bg-slate-800 dark:text-pink-300'
              }
            >
              <UserIcon className={'h-3.5 w-3.5 text-rose-500'} />
              <span>{'ABOUT ME · 关于博主'}</span>
              <span
                className={
                  'rounded-full border border-slate-800 bg-white px-1.5 font-mono text-[10px] text-slate-800 dark:bg-slate-900 dark:text-pink-200'
                }
              >
                {h || 'SERENITY'}
              </span>
            </div>
            <h1
              className={
                'flex items-center gap-3 font-serif text-2xl font-extrabold text-slate-900 dark:text-pink-100 sm:text-3xl'
              }
            >
              <span>{S}</span>
              <DynamicElement className={'h-7 w-7 animate-spin-slow text-pink-400'} />
            </h1>
            {T ? (
              <p
                className={'max-w-xl text-xs italic text-slate-600 dark:text-slate-300 sm:text-sm'}
              >
                {T}
              </p>
            ) : null}
          </div>
          <span
            className={
              'flex items-center gap-2 rounded-full border-2 border-slate-800 bg-pink-100/90 p-1.5 shadow-[2px_2px_0px_#000] dark:bg-slate-800'
            }
          >
            <b
              className={
                'flex items-center gap-2 rounded-full border border-slate-800 bg-rose-500 px-4 py-2 text-xs font-black text-white shadow-[1.5px_1.5px_0px_#000]'
              }
            >
              <UserIcon className={'h-4 w-4 text-rose-200'} />
              {'个人概览'}
            </b>
          </span>
        </div>
      </header>
      <div className={'grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12'}>
        <aside
          className={
            'about-identity-card relative flex flex-col justify-between gap-6 overflow-hidden rounded-[32px_20px_28px_24px] border-[3px] border-slate-800 bg-gradient-to-b from-pink-50/90 via-white to-pink-50/50 p-6 shadow-[6px_6px_0px_#f472b6] dark:border-pink-300/80 dark:from-slate-900/95 dark:via-slate-900 dark:to-slate-900/90 dark:shadow-[6px_6px_0px_#9d174d] sm:p-8 lg:col-span-5'
          }
        >
          {identity.backgroundImage?.trim() ? (
            <img
              src={identity.backgroundImage.trim()}
              alt={''}
              className={'identity-card-background'}
              decoding={'async'}
              loading={'eager'}
              onError={(event) => {
                event.currentTarget.hidden = true;
              }}
            />
          ) : null}
          <span className={'identity-card-shade'} aria-hidden={true} />
          <Tape className={'-top-3 left-12 h-6 w-28 bg-pink-300/90 dark:bg-pink-600/80'} />
          <Tape className={'-top-3 right-10 h-5 w-20 bg-amber-200/90 dark:bg-amber-400/80'} />
          <div
            className={
              identity.bio?.trim() ? 'identity-card-layout has-bio' : 'identity-card-layout'
            }
          >
            <div className={'relative z-10 space-y-5'}>
              <div
                className={
                  'flex flex-col items-center gap-5 text-center sm:flex-row sm:items-start sm:text-left'
                }
              >
                <div className={'relative shrink-0'}>
                  <span
                    className={
                      'block rounded-3xl border-[3px] border-slate-800 bg-white p-1.5 shadow-[3px_3px_0px_#000] dark:bg-slate-800'
                    }
                  >
                    <img
                      src={N}
                      alt={h}
                      className={'h-24 w-24 rounded-2xl object-cover sm:h-28 sm:w-28'}
                    />
                  </span>
                  <small
                    className={
                      'absolute -bottom-2 -right-1 flex items-center gap-1 rounded-full border-2 border-slate-800 bg-rose-500 px-2.5 py-0.5 text-[10px] font-black text-white'
                    }
                  >
                    <i
                      className={'h-2 w-2 rounded-full'}
                      style={{
                        backgroundColor: '#22c55e',
                      }}
                      aria-hidden={!0}
                    />
                    {'在线中'}
                  </small>
                </div>
                <div className={'min-w-0 flex-1 space-y-1.5'}>
                  <div
                    className={'flex flex-wrap items-center justify-center gap-2 sm:justify-start'}
                  >
                    <h2
                      className={'font-serif text-2xl font-black text-slate-900 dark:text-pink-100'}
                    >
                      {h}
                    </h2>
                    {P.map((ae) => (
                      <span
                        key={ae}
                        className={
                          'rounded-full border border-pink-300 bg-pink-100 px-2 py-0.5 text-[10px] font-black text-rose-600 dark:bg-slate-800 dark:text-pink-300'
                        }
                      >
                        {ae}
                      </span>
                    ))}
                  </div>
                  {v ? (
                    <p
                      className={
                        'flex items-center justify-center gap-1 text-[11px] font-bold text-slate-500 sm:justify-start'
                      }
                    >
                      <MapPinIcon className={'h-3.5 w-3.5 text-rose-500'} />
                      {'个人足迹 · '}
                      {v}
                    </p>
                  ) : null}
                </div>
              </div>
              <div className={'space-y-2'}>
                <h3
                  className={
                    'flex items-center gap-1.5 font-serif text-xs font-black text-slate-800 dark:text-pink-200'
                  }
                >
                  <CpuIcon className={'h-3.5 w-3.5 text-rose-500'} />
                  {'创作方向'}
                </h3>
                <div className={'flex flex-wrap gap-1.5'}>
                  {(themeConfig?.profileInterests
                    ? aboutTagList(
                        (themeConfig.profileInterests.realNode ?? themeConfig.profileInterests)
                          .directions,
                      ).map((title) => ({
                        title,
                        time: title,
                      }))
                    : b.filter((ae) => ae.type === 'journey').slice(0, 5)
                  ).map((ae) => (
                    <span
                      key={`${ae.time}-${ae.title}`}
                      className={
                        'flex items-center gap-1 rounded-xl border border-pink-300 bg-pink-100 px-2.5 py-1 text-[10px] font-bold text-rose-700 dark:bg-slate-800 dark:text-pink-300'
                      }
                    >
                      <Jt className={'h-3 w-3'} />
                      {ae.title}
                    </span>
                  ))}
                </div>
              </div>
              <div className={'space-y-2'}>
                <h3
                  className={
                    'flex items-center gap-1.5 font-serif text-xs font-black text-slate-800 dark:text-pink-200'
                  }
                >
                  <CoffeeIcon className={'h-3.5 w-3.5 text-amber-500'} />
                  {'生活碎片'}
                </h3>
                <div className={'flex flex-wrap gap-2'}>
                  {(themeConfig?.profileInterests
                    ? aboutTagList(
                        (themeConfig.profileInterests.realNode ?? themeConfig.profileInterests)
                          .fragments,
                      )
                    : ['写作', '独立开发', '视觉设计', '动漫', '游戏']
                  ).map((ae) => (
                    <span
                      key={ae}
                      className={
                        'rounded-full border border-pink-200 bg-pink-100/80 px-2.5 py-1 text-[11px] font-bold text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-pink-200'
                      }
                    >
                      {ae}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            {identity.bio?.trim() ? (
              <section className={'identity-card-bio'}>
                <h3>{identity.bioTitle?.trim() || '\u5173\u4e8e\u6211'}</h3>
                <p>{identity.bio.trim()}</p>
              </section>
            ) : null}
          </div>
          <footer
            className={
              'relative z-10 flex flex-wrap items-center justify-between gap-3 border-t-2 border-dashed border-pink-200 pt-4 dark:border-pink-900/60'
            }
          >
            {se.length ? (
              <div className={'flex gap-2'}>
                {se.map((ae) => (
                  <a
                    key={ae.label}
                    href={ae.url}
                    target={'_blank'}
                    rel={'noopener noreferrer'}
                    aria-label={ae.label}
                    title={ae.label}
                    className={
                      'grid h-9 w-9 place-items-center rounded-xl border-2 border-slate-800 bg-pink-100 text-slate-800 shadow-[1.5px_1.5px_0px_#000] transition-colors hover:bg-rose-500 hover:text-white dark:bg-slate-800 dark:text-pink-200'
                    }
                  >
                    <ThemeIcon spec={ae.iconClass} fallback={Link2Icon} size={16} />
                  </a>
                ))}
              </div>
            ) : null}
            <div className={'flex gap-3 font-serif text-[10px] font-bold text-slate-500'}>
              {ke.slice(0, 3).map((ae, D) => (
                <span key={`${ae.value}-${D}`}>
                  <b className={'mr-1 text-rose-500'}>{ae.value}</b>
                  {ae.label}
                </span>
              ))}
            </div>
          </footer>
        </aside>
        <section
          className={
            'group relative flex min-h-[430px] flex-col justify-end overflow-hidden rounded-[32px_20px_28px_24px] border-[3px] border-slate-800 bg-slate-800 p-8 shadow-[6px_6px_0px_#f472b6] dark:border-pink-300/80 dark:shadow-[6px_6px_0px_#9d174d] sm:p-10 lg:col-span-7'
          }
        >
          {_ ? (
            <img
              src={_}
              alt={''}
              className={
                'absolute inset-0 h-full w-full object-cover opacity-90 transition-transform duration-700 group-hover:scale-105'
              }
            />
          ) : null}
          <span
            className={
              'absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/35 to-slate-950/10'
            }
          />
          <div className={'relative z-10 max-w-2xl space-y-3 text-white'}>
            {O || B ? (
              <small
                className={
                  'inline-block rounded-full border border-white/40 bg-rose-500/90 px-3 py-1 font-mono text-xs font-black'
                }
              >
                {[O, B].filter(Boolean).join(' · ')}
              </small>
            ) : null}
            {k || R ? (
              <h2 className={'font-serif text-2xl font-black leading-snug sm:text-4xl'}>
                {k}
                {R ? (
                  <React.Fragment>
                    <br />
                    {R}
                  </React.Fragment>
                ) : null}
              </h2>
            ) : null}
            {C ? <p className={'text-xs leading-6 text-white/90 sm:text-sm'}>{C}</p> : null}
          </div>
        </section>
      </div>
      {F.length ? (
        <MilestoneTimeline entries={F} range={xe} title={De} />
      ) : (
        <EmptyState className={'is-large'} label={'沿途节点与建站年表暂无数据'} />
      )}
      {f ? (
        <section
          className={
            'relative space-y-6 overflow-hidden rounded-[28px_20px_24px_18px] border-2 border-slate-800 bg-gradient-to-b from-pink-50/90 via-white to-pink-50/60 p-6 shadow-[6px_6px_0px_#f472b6] dark:border-pink-300/80 dark:from-slate-900/95 dark:via-slate-900 dark:to-slate-900/90 dark:shadow-[6px_6px_0px_#9d174d] sm:p-8'
          }
        >
          <Tape className={'-top-3 right-1/4 h-6 w-28 bg-pink-300/90 dark:bg-pink-600/80'} />
          <header
            className={
              'flex flex-wrap items-center justify-between gap-4 border-b border-pink-200/80 pb-5 dark:border-slate-800'
            }
          >
            <div className={'flex items-center gap-3'}>
              <span
                className={
                  'grid h-12 w-12 place-items-center rounded-2xl border-2 border-slate-800 bg-rose-500 text-white shadow-[2px_2px_0px_#000]'
                }
              >
                <Gamepad2Icon className={'h-6 w-6'} />
              </span>
              <span>
                <h2 className={'font-serif text-xl font-black text-slate-900 dark:text-pink-100'}>
                  {Q}
                </h2>
                <p className={'font-mono text-xs text-slate-500 dark:text-pink-300'}>{M}</p>
              </span>
            </div>
          </header>
          {x ? (
            <div className={'grid min-h-48 place-items-center text-xs font-bold text-slate-400'}>
              {'正在同步 Steam 游戏库...'}
            </div>
          ) : null}
          {isHalo ? null : (
            <div className={'grid min-h-48 place-items-center text-xs font-bold text-slate-400'}>
              {'Steam 游戏库将在 Halo 中显示'}
            </div>
          )}
          {c ? <EmptyState className={'is-large'} label={'Steam 游戏库尚未就绪'} hint={c} /> : null}
          {r ? (
            <React.Fragment>
              <div className={'about-steam-profile-card'}>
                <div className={'profile-steam-summary about-demo-steam-summary'}>
                  <a
                    className={'profile-steam-avatar'}
                    href={r.player.profileUrl}
                    target={'_blank'}
                    rel={'noopener noreferrer'}
                    aria-label={`访问 ${r.player.name} 的 Steam 主页`}
                  >
                    {r.player.avatar ? (
                      <img src={r.player.avatar} alt={`${r.player.name} Steam 头像`} />
                    ) : (
                      <EmptyState label={'暂无头像'} />
                    )}
                  </a>
                  <div className={'profile-steam-user'}>
                    <header>
                      <a href={r.player.profileUrl} target={'_blank'} rel={'noopener noreferrer'}>
                        <strong>{r.player.name}</strong>
                      </a>
                      <span className={r.player.state > 0 ? 'is-online' : ''}>
                        <i />
                        {r.player.stateLabel}
                      </span>
                      {r.windowsMinutes != null ? (
                        <em>
                          {'Windows '}
                          {gd(r.windowsMinutes)}
                        </em>
                      ) : null}
                    </header>
                    <p>
                      {'最近在线 '}
                      {yd(r.player.lastLogoff, !0)}
                    </p>
                    <div>
                      <b>
                        {'Lv.'}
                        {r.level}
                      </b>
                      <i>
                        <span
                          style={{
                            width: `${r.levelProgress}%`,
                          }}
                        />
                      </i>
                      <b>
                        {'Lv.'}
                        {r.nextLevel}
                      </b>
                      {r.xpNeeded != null ? (
                        <small>
                          {r.xpNeeded}
                          {' XP 升级'}
                        </small>
                      ) : null}
                    </div>
                  </div>
                  {L && (
                    <aside>
                      <span>
                        <b>{r.gameCount}</b>
                        {' 游戏'}
                      </span>
                      <span>
                        <b>{gd(r.totalMinutes)}</b>
                        {' 总时长'}
                      </span>
                      {ee && r.friendCount != null ? (
                        <span>
                          <b>{r.friendCount}</b>
                          {' 好友'}
                        </span>
                      ) : null}
                      {re && r.badgeCount != null ? (
                        <React.Fragment>
                          <span>
                            <b>{r.badgeCount}</b>
                            {' 徽章'}
                          </span>
                          <span>
                            <b>{r.xp}</b>
                            {' XP'}
                          </span>
                        </React.Fragment>
                      ) : null}
                    </aside>
                  )}
                </div>
                {pe && r.achievement ? (
                  <section className={'profile-steam-achievement about-demo-steam-achievement'}>
                    <header>
                      <strong>{r.achievement.gameName}</strong>
                      <span>
                        <b>
                          {r.achievement.achieved}
                          {' / '}
                          {r.achievement.total}
                        </b>
                        {'　'}
                        {r.achievement.percentage}
                        {'%'}
                      </span>
                    </header>
                    <i>
                      <span
                        style={{
                          width: `${r.achievement.percentage}%`,
                        }}
                      />
                    </i>
                    <div>
                      {r.achievement.items.map((ae) => (
                        <span key={`${ae.name}-${ae.unlockedAt}`}>
                          <b>{ae.name}</b>
                          <time>{yd(ae.unlockedAt, !0)}</time>
                        </span>
                      ))}
                    </div>
                  </section>
                ) : null}
              </div>
              {ne &&
                (r.games.length > 0 ? (
                  <div className={'profile-game-library'}>
                    <div className={'profile-game-controls'}>
                      <span>{`全部 ${r.games.length} 款游戏`}</span>
                      <button
                        type={'button'}
                        aria-label={'向左浏览游戏'}
                        onClick={(E) => {
                          const strip = E.currentTarget.parentElement.nextElementSibling;
                          strip.scrollBy({
                            left: -strip.clientWidth * 0.8,
                            behavior: 'smooth',
                          });
                        }}
                      >
                        {'←'}
                      </button>
                      <button
                        type={'button'}
                        aria-label={'向右浏览游戏'}
                        onClick={(E) => {
                          const strip = E.currentTarget.parentElement.nextElementSibling;
                          strip.scrollBy({
                            left: strip.clientWidth * 0.8,
                            behavior: 'smooth',
                          });
                        }}
                      >
                        {'→'}
                      </button>
                    </div>
                    <div
                      className={'profile-game-strip about-demo-game-strip'}
                      tabIndex={0}
                      role={'region'}
                      aria-label={'Steam 全部游戏，可左右滚动'}
                    >
                      {r.games.map((ae) => (
                        <a
                          key={ae.appId}
                          className={'profile-game-card about-demo-game-card'}
                          href={ae.storeUrl}
                          target={'_blank'}
                          rel={'noopener noreferrer'}
                        >
                          {ae.cover ? (
                            <img
                              src={ae.cover}
                              alt={ae.name}
                              loading={'eager'}
                              decoding={'async'}
                              referrerPolicy={'no-referrer'}
                              onError={(D) => {
                                const image = D.currentTarget;
                                if (ae.coverFallback && image.dataset.coverFallback !== 'true') {
                                  image.dataset.coverFallback = 'true';
                                  image.style.objectFit = 'contain';
                                  image.src = ae.coverFallback;
                                } else image.hidden = !0;
                              }}
                            />
                          ) : (
                            <EmptyState label={'暂无封面'} />
                          )}
                          <div>
                            <strong>{ae.name}</strong>
                            <span>
                              {'总计 '}
                              {gd(ae.minutes)}
                            </span>
                          </div>
                        </a>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className={'profile-steam-state is-compact'}>
                    <span>
                      <strong>{'游戏库还是空的'}</strong>
                      <small>
                        {
                          'Steam 暂未返回公开游戏。如已有游戏，请站长检查 Steam ID、API Key，将 Steam 个人资料和游戏详情设为公开，并重新同步。'
                        }
                      </small>
                    </span>
                  </div>
                ))}
            </React.Fragment>
          ) : null}
        </section>
      ) : null}
    </section>
  );
}
const Nj = '' + new URL('../assets/card_thumb_astrahub.webp', import.meta.url).href;
const fn = (n = 'pop') => {
  try {
    const r = window.AudioContext || window.webkitAudioContext;
    if (!r) return;
    const u = new r();
    if (n === 'pop') {
      const c = u.createOscillator();
      const d = u.createGain();
      c.type = 'sine';
      c.frequency.setValueAtTime(400, u.currentTime);
      c.frequency.exponentialRampToValueAtTime(800, u.currentTime + 0.08);
      d.gain.setValueAtTime(0.15, u.currentTime);
      d.gain.exponentialRampToValueAtTime(0.01, u.currentTime + 0.08);
      c.connect(d);
      d.connect(u.destination);
      c.start();
      c.stop(u.currentTime + 0.09);
    } else
      n === 'sparkle' &&
        [523.25, 659.25, 783.99, 1046.5].forEach((c, d) => {
          const f = u.createOscillator();
          const x = u.createGain();
          f.type = 'triangle';
          f.frequency.value = c;
          x.gain.setValueAtTime(0.08, u.currentTime + d * 0.04);
          x.gain.exponentialRampToValueAtTime(0.001, u.currentTime + d * 0.04 + 0.15);
          f.connect(x);
          x.connect(u.destination);
          f.start(u.currentTime + d * 0.04);
          f.stop(u.currentTime + d * 0.04 + 0.16);
        });
  } catch {}
};
const useSerenityPostVote = createUsePostVote(React);
const PostCard = ({
  post: post,
  themeConfig: themeConfig,
  onSelectPost: onSelectPost,
  onLikePost: onLikePost,
}) => {
  const [d, x, b, votePending, voteError] = useSerenityPostVote(post.id, post.likes);
  return (
    <div
      className={
        'space-reference-article-card relative group transition-all duration-300 h-[430px] sm:h-[232px]'
      }
    >
      <div
        className={
          'absolute -top-3 left-6 z-20 pointer-events-none drop-shadow-sm transform -rotate-12 group-hover:rotate-0 transition-transform'
        }
      >
        <Oa className={'w-5 h-8 text-rose-400 dark:text-pink-300'} />
      </div>
      <div
        onClick={() => {
          themeConfig.enableSoundEffects && fn('pop');
          onSelectPost(post);
        }}
        className={
          'relative bg-white dark:bg-slate-900 p-3.5 sm:p-4.5 cursor-pointer transform hover:-translate-y-1.5 transition-all duration-300 h-full flex flex-col justify-between border-2 border-slate-800 dark:border-pink-300/80 shadow-[5px_5px_0px_#f472b6] dark:shadow-[5px_5px_0px_#9d174d] hover:shadow-[8px_8px_0px_#fb7185] rounded-[24px_14px_22px_16px]'
        }
      >
        <Iy type={themeConfig.cornerOrnament} position={'top-right'} />
        {post.isPinned && (
          <div className={'absolute top-1 right-4 z-10 scale-90'}>
            <_DynamicElement7
              text={'萌主精选'}
              subtext={'MUST READ'}
              icon={<PinIcon className={'w-3 h-3 text-rose-600 fill-rose-600'} />}
            />
          </div>
        )}
        <div className={'flex flex-col sm:flex-row gap-3.5 sm:gap-4 items-stretch h-full'}>
          <div
            className={
              'relative group/img w-full sm:w-[40%] shrink-0 h-44 sm:h-auto min-h-[150px] p-1.5 bg-pink-50/80 dark:bg-slate-800/80 rounded-2xl border-2 border-dashed border-pink-200 dark:border-pink-900/60 shadow-inner flex flex-col justify-between'
            }
          >
            <Tape className={'-top-2 left-3 w-14 h-4 bg-amber-200/90 dark:bg-amber-400/80'} />
            <div
              className={
                'relative w-full h-full overflow-hidden rounded-xl bg-slate-200 dark:bg-slate-700'
              }
            >
              <img
                {...responsiveImageProps(
                  post.coverImage,
                  '(max-width: 640px) 100vw, (max-width: 1280px) 40vw, 25vw',
                )}
                onError={fallbackOriginalImage}
                alt={post.title}
                loading={'eager'}
                decoding={'async'}
                referrerPolicy={'no-referrer'}
                className={
                  'w-full h-full object-cover transform group-hover/img:scale-110 transition-transform duration-700 ease-out'
                }
              />
              <span
                className={
                  'absolute top-2 left-2 px-2.5 py-0.5 bg-rose-500 text-white font-bold text-[10px] sm:text-[11px] rounded-full border border-slate-900 shadow-[2px_2px_0px_#000] flex items-center gap-1'
                }
              >
                <Jt className={'w-2.5 h-2.5 text-pink-200'} />
                <span>{post.category}</span>
              </span>
              <span
                className={
                  'absolute bottom-2 right-2 px-2 py-0.5 bg-slate-900 text-amber-300 font-mono text-[10px] font-bold rounded-md border border-amber-300 shadow-sm'
                }
              >
                {post.numberTag}
              </span>
            </div>
          </div>
          <div className={'flex flex-col flex-1 justify-between min-w-0 space-y-2 py-0.5'}>
            <div className={'flex items-center justify-between gap-1 flex-wrap'}>
              <div className={'flex flex-wrap gap-1'}>
                {post.tags.slice(0, 2).map((h, N) => (
                  <span
                    key={N}
                    className={
                      'text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 dark:bg-amber-950/80 dark:text-amber-200 border border-amber-300/80 dark:border-amber-700/60 shadow-[1px_1px_0px_#f59e0b] flex items-center gap-0.5'
                    }
                  >
                    <Jt className={'w-2.5 h-2.5 text-amber-600 dark:text-amber-400'} />
                    <span>{h}</span>
                  </span>
                ))}
              </div>
              <span
                className={
                  'text-[10px] sm:text-[11px] text-slate-500 font-serif flex items-center gap-0.5 shrink-0 font-bold'
                }
              >
                <CalendarIcon className={'w-3 h-3 text-rose-400'} />
                <span>
                  {post.publishedMonth}
                  {post.publishedDay}
                  {'日'}
                </span>
              </span>
            </div>
            <h2
              className={
                'text-sm sm:text-base font-extrabold text-slate-900 dark:text-pink-100 group-hover:text-rose-500 dark:group-hover:text-pink-300 transition-colors line-clamp-2 leading-snug flex items-center gap-2 font-serif'
              }
            >
              <div className={'relative shrink-0'}>
                {post.author.avatar ? (
                  <img
                    src={post.author.avatar}
                    alt={post.author.name}
                    referrerPolicy={'no-referrer'}
                    className={
                      'w-5 h-5 rounded-full object-cover border-2 border-slate-800 dark:border-pink-300 shadow-sm'
                    }
                  />
                ) : (
                  <span
                    className={
                      'w-5 h-5 rounded-full border-2 border-slate-800 dark:border-pink-300 bg-rose-100 text-[9px] font-black flex items-center justify-center'
                    }
                  >
                    {post.author.name.slice(0, 1)}
                  </span>
                )}
              </div>
              <span className={'line-clamp-2'}>{post.title}</span>
            </h2>
            <p
              className={
                'text-[13px] sm:text-sm text-slate-600 dark:text-slate-300 line-clamp-2 leading-relaxed pl-2 border-l-2 border-rose-400 dark:border-rose-500 font-sans italic bg-pink-50/40 dark:bg-slate-800/40 py-1 rounded-r-md'
              }
            >
              {'“'}
              {post.excerpt}
              {'”'}
            </p>
            {post.author.location || post.author.listeningTo ? (
              <div
                className={
                  'flex flex-wrap items-center gap-1.5 text-[10px] text-slate-600 dark:text-slate-300 pt-0.5'
                }
              >
                {post.author.location ? (
                  <span
                    className={
                      'flex items-center gap-1 px-2 py-0.5 rounded-full bg-rose-50 dark:bg-slate-800 border border-slate-800 dark:border-pink-800/60 font-semibold shadow-[1px_1px_0px_#fda4af]'
                    }
                  >
                    <MapPinIcon className={'w-2.5 h-2.5 text-rose-500 shrink-0'} />
                    <span>{post.author.location}</span>
                  </span>
                ) : null}
                {post.author.listeningTo ? (
                  <span
                    className={
                      'flex items-center gap-1 px-2 py-0.5 rounded-full bg-rose-50 dark:bg-slate-800 border border-slate-800 dark:border-pink-800/60 font-semibold shadow-[1px_1px_0px_#fda4af] truncate max-w-[130px]'
                    }
                  >
                    <HeadphonesIcon
                      className={'w-2.5 h-2.5 text-rose-500 shrink-0 animate-pulse'}
                    />
                    <span className={'truncate'}>{post.author.listeningTo}</span>
                  </span>
                ) : null}
              </div>
            ) : null}
            <div
              className={
                'flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 pt-2 border-t-2 border-dashed border-pink-200 dark:border-pink-900/60'
              }
            >
              <div
                className={
                  'flex items-center gap-2.5 text-[10px] sm:text-[11px] font-bold font-mono'
                }
              >
                <span className={'flex items-center gap-0.5'}>
                  <ClockIcon className={'w-3 h-3 text-rose-400 shrink-0'} />
                  {post.readTimeMinutes}
                  {'分钟'}
                </span>
                <span className={'flex items-center gap-0.5'}>
                  <EyeIcon className={'w-3 h-3 text-rose-400 shrink-0'} />
                  {post.views}
                </span>
                <span className={'flex items-center gap-0.5'}>
                  <MessageCircleIcon className={'w-3 h-3 text-rose-400 shrink-0'} />
                  {post.commentsCount}
                </span>
              </div>
              <div className={'flex items-center gap-1.5'}>
                <button
                  onClick={b}
                  disabled={d || votePending}
                  aria-pressed={d}
                  aria-label={voteError || (d ? '\u5df2\u70b9\u8d5e' : '\u70b9\u8d5e')}
                  title={voteError || ''}
                  className={`flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-extrabold transition-all duration-300 border border-slate-800 cursor-pointer ${d ? 'bg-rose-500 text-white shadow-[2px_2px_0px_#000] scale-105' : 'bg-amber-100 text-rose-600 hover:bg-rose-200 dark:bg-slate-800 dark:text-pink-300 shadow-[1.5px_1.5px_0px_#000]'}`}
                >
                  <Wy className={`w-3 h-3 ${d ? 'text-white' : 'text-rose-500'}`} filled={d} />
                  <span>{x}</span>
                </button>
                <div
                  className={
                    'w-6 h-6 rounded-full bg-slate-900 text-amber-300 border border-slate-800 group-hover:bg-rose-500 group-hover:text-white flex items-center justify-center text-xs transition-all duration-300 shrink-0 shadow-[1.5px_1.5px_0px_#000]'
                  }
                >
                  <ArrowUpRightIcon className={'w-3.5 h-3.5'} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
const Xd = {
  palette: 'sakura',
  borderStyle: 'lace',
  cornerOrnament: 'catPaws',
  backgroundPattern: 'none',
  particleType: 'none',
  enableSoundEffects: !1,
  enableCursorTrail: !1,
  enableFloatingStickers: !1,
  customCardRadius: 18,
};
const Dj = [
  '壹月',
  '贰月',
  '叁月',
  '肆月',
  '伍月',
  '陆月',
  '柒月',
  '捌月',
  '玖月',
  '拾月',
  '拾壹月',
  '拾贰月',
];
function _j(n, r) {
  const u = n.publishedAt || n.date;
  const c = new Date(u);
  const d = u.match(/(?:(\d{4})年)?(\d{1,2})月(\d{1,2})日/);
  const f = Number.isNaN(c.getTime()) ? Number(d?.[2] || 0) - 1 : c.getMonth();
  const x = Number.isNaN(c.getTime()) ? d?.[3] || '' : String(c.getDate()).padStart(2, '0');
  const g = Number.isNaN(c.getTime()) ? d?.[1] || '' : String(c.getFullYear());
  const b = n.author?.name?.trim() || siteInfo?.title?.trim() || 'Wangxinyang';
  const h = n.author?.avatar?.trim() || siteInfo?.logo?.trim() || '';
  return {
    id: n.id,
    numberTag: `NO. ${String(r + 1).padStart(2, '0')}`,
    title: n.title,
    excerpt: n.excerpt,
    content: n.content || n.rawContent || n.excerpt,
    coverImage: n.cover || Nj,
    tags: n.tags.map((N) => (N.startsWith('#') ? N : `#${N}`)),
    category: n.category || '未分类',
    author: {
      name: b,
      avatar: h,
      location: '',
      weather: '',
      timeOfDay: '',
      listeningTo: '',
    },
    readTimeMinutes: Number.parseInt(n.readTime, 10) || 1,
    views: n.views,
    likes: n.likes ?? 0,
    commentsCount: n.comments,
    publishedMonth: Dj[f] || '',
    publishedDay: x,
    publishedYear: g,
    isPinned: n.pinned,
  };
}
function HomePostCard({ post: post, index: index, onOpen: onOpen }) {
  return (
    <PostCard
      post={_j(post, index)}
      themeConfig={Xd}
      onSelectPost={() => onOpen(post)}
      onLikePost={() => {}}
    />
  );
}
const HomeToolbar = ({
  categories: categories,
  selectedCategory: selectedCategory,
  onSelectCategory: onSelectCategory,
  postCounts: postCounts,
  totalPosts: totalPosts,
  featuredPosts: featuredPosts,
  feedLayout: feedLayout,
  onChangeLayout: onChangeLayout,
  themeConfig: themeConfig,
}) => {
  const h = (N) =>
    N === '全部' ? (
      <SparklesIcon className={'w-3.5 h-3.5 text-amber-400'} />
    ) : N.includes('插件') || N.includes('工具') ? (
      <PuzzleIcon className={'w-3.5 h-3.5 text-sky-400'} />
    ) : N.includes('随笔') || N.includes('生活') ? (
      <FeatherIcon className={'w-3.5 h-3.5 text-rose-400'} />
    ) : N.includes('前端') || N.includes('开发') ? (
      <CodeIcon className={'w-3.5 h-3.5 text-indigo-400'} />
    ) : (
      <TagIcon className={'w-3.5 h-3.5 text-rose-400'} />
    );
  return (
    <div
      className={
        'relative z-10 w-full bg-white dark:bg-slate-900 p-3 sm:p-4 rounded-[22px_12px_20px_16px] border-2 border-slate-800 dark:border-pink-300/80 shadow-[4px_4px_0px_#f472b6] dark:shadow-[4px_4px_0px_#9d174d] transition-all duration-300'
      }
    >
      <div
        className={
          'flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-3 sm:gap-4'
        }
      >
        <div className={'-my-2 flex items-center gap-2 overflow-x-auto px-1 py-2 custom-scrollbar'}>
          {categories.map((N) => {
            const v = postCounts[N] ?? (N === '全部' ? totalPosts : 0);
            const _ = selectedCategory === N;
            return (
              <button
                key={N}
                type={'button'}
                aria-pressed={_}
                onClick={() => {
                  themeConfig.enableSoundEffects && fn('pop');
                  onSelectCategory(N);
                }}
                className={`group relative flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-black transition-[transform,background-color,color,box-shadow] duration-200 shrink-0 cursor-pointer border border-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400 focus-visible:ring-offset-2 active:translate-y-0 active:shadow-none ${_ ? '-translate-y-0.5 bg-rose-500 text-white shadow-[2px_2px_0px_#000] [&_svg]:text-white' : 'bg-amber-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 hover:-translate-y-0.5 hover:bg-rose-200 dark:hover:bg-slate-700 shadow-[1.5px_1.5px_0px_#000] hover:shadow-[2px_2px_0px_#000]'}`}
              >
                <span className={'shrink-0'}>{h(N)}</span>
                <span>{N}</span>
                <span
                  className={`text-[10px] font-mono px-1.5 py-0.2 rounded-full font-extrabold transition-colors border border-slate-800 ${_ ? 'bg-slate-900 text-amber-300' : 'bg-white dark:bg-slate-900 text-rose-600 dark:text-pink-300'}`}
                >
                  {v}
                </span>
              </button>
            );
          })}
        </div>
        <div
          className={
            'flex items-center justify-between lg:justify-end gap-3 pt-2 lg:pt-0 border-t lg:border-t-0 border-slate-200 dark:border-pink-900/40'
          }
        >
          <div
            className={
              'flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 dark:bg-slate-800 text-xs font-serif font-bold text-slate-800 dark:text-slate-300 border border-slate-800 shadow-[1.5px_1.5px_0px_#000]'
            }
          >
            <span className={'w-2 h-2 rounded-full bg-rose-500 animate-ping'} />
            <span>
              {'精选 '}
              <strong className={'text-rose-600 dark:text-pink-300 font-sans'}>
                {featuredPosts}
              </strong>
              {' 篇手记'}
            </span>
          </div>
          <div
            className={
              'flex items-center gap-1 bg-pink-100 dark:bg-slate-800 p-1 rounded-full border border-slate-800 shadow-[2px_2px_0px_#000]'
            }
          >
            <button
              onClick={() => {
                themeConfig.enableSoundEffects && fn('pop');
                onChangeLayout('double');
              }}
              className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black transition-all duration-200 cursor-pointer border border-transparent ${feedLayout === 'double' ? 'bg-rose-500 text-white border-slate-800 shadow-[1.5px_1.5px_0px_#000] scale-105' : 'text-slate-700 dark:text-slate-300 hover:text-rose-600'}`}
              title={'精致双列卡片'}
            >
              <Grid2x2Icon className={'w-3.5 h-3.5'} />
              <span>{'双列'}</span>
            </button>
            <button
              onClick={() => {
                themeConfig.enableSoundEffects && fn('pop');
                onChangeLayout('triple');
              }}
              className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black transition-all duration-200 cursor-pointer border border-transparent ${feedLayout === 'triple' ? 'bg-rose-500 text-white border-slate-800 shadow-[1.5px_1.5px_0px_#000] scale-105' : 'text-slate-700 dark:text-slate-300 hover:text-rose-600'}`}
              title={'紧凑三列网格'}
            >
              <LayoutGridIcon className={'w-3.5 h-3.5'} />
              <span>{'三列'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
function BlogSidebar({ children: children }) {
  return (
    <aside className={'blog-widgets shell-sticky'} aria-label={'博客信息'}>
      {children}
    </aside>
  );
}
const ih = ['pink', 'yellow', 'blue', 'green', 'purple', 'orange'];
const Ej = [
  {
    metadata: {
      name: 'preview-wish-1',
    },
    spec: {
      nickname: '小猫咕噜',
      content: '祝 Serenity 的小站越来越好看！希望能看到更多有趣的创作。',
      color: 'pink',
      type: 'wish',
      status: 'approved',
      createdAt: new Date(Date.now() - 10 * 6e4).toISOString(),
    },
  },
  {
    metadata: {
      name: 'preview-wish-2',
    },
    spec: {
      nickname: '星空漫游者',
      content: '从星链漫游到这里，柔软的配色让人想多停留一会儿。',
      color: 'purple',
      type: 'wish',
      status: 'approved',
      createdAt: new Date(Date.now() - 2 * 36e5).toISOString(),
    },
  },
  {
    metadata: {
      name: 'preview-wish-3',
    },
    spec: {
      nickname: '草莓大福',
      content: '愿每一个认真写博客的人，都能一直保留表达的热情。',
      color: 'yellow',
      type: 'wish',
      status: 'approved',
      createdAt: new Date(Date.now() - 864e5).toISOString(),
    },
  },
];
const Mj = {
  pink: '🎀',
  yellow: '🍰',
  blue: '🫧',
  green: '🍀',
  purple: '🌟',
  orange: '🍊',
};
function Tj(n, r) {
  if (!n || typeof n != 'object') return r;
  const u = n;
  const c = u.error ?? u.message;
  return typeof c == 'string' && c.trim() ? c : r;
}
function Bj(n) {
  if (!n) return '刚刚';
  const r = new Date(n);
  return Number.isNaN(r.getTime())
    ? '刚刚'
    : new Intl.DateTimeFormat('zh-CN', {
        month: '2-digit',
        day: '2-digit',
      })
        .format(r)
        .replace('/', '.');
}
function oh(n) {
  return [...n].sort((r, u) => {
    const c = Date.parse(r.spec?.createdAt ?? r.metadata?.creationTimestamp ?? '') || 0;
    return (Date.parse(u.spec?.createdAt ?? u.metadata?.creationTimestamp ?? '') || 0) - c;
  });
}
function _DynamicElement8({ order: order }) {
  const r = React.useMemo(() => oh(isHalo ? wishItems : Ej), []);
  const [u, c] = React.useState(r);
  const [d, f] = React.useState(!1);
  const [x, g] = React.useState('');
  const [b, h] = React.useState('');
  const [N, v] = React.useState('pink');
  const [_, O] = React.useState(!1);
  const [B, k] = React.useState('');
  const [R, C] = React.useState(!1);
  const A = async (j) => {
    j.preventDefault();
    const S = b.trim();
    if (!S) {
      C(!0);
      k('先写下一点愿望吧');
      return;
    }
    O(!0);
    k('');
    try {
      const T = await fetch('/apis/anonymous.wishboard.aobp.cn/v1alpha1/wishes/-/submit', {
        method: 'POST',
        credentials: 'same-origin',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          content: S,
          nickname: x.trim() || '匿名旅人',
          type: 'wish',
          color: N,
          anonymous: !x.trim(),
        }),
      });
      const P = await T.json().catch(() => null);
      if (!T.ok) throw new Error(Tj(P, '便签没有贴上，请稍后再试'));
      P?.status === 'approved' && P.wish
        ? (c((Q) => oh([P.wish, ...Q])), k('心愿已经贴上啦'))
        : k(P?.message || '便签已提交，审核后会出现在这里');
      C(!1);
      g('');
      h('');
    } catch (T) {
      C(!0);
      k(T instanceof Error ? T.message : '便签没有贴上，请稍后再试');
    } finally {
      O(!1);
    }
  };
  return (
    <section
      className={'blog-widget widget-wishboard panel'}
      style={{
        order: order,
      }}
      aria-label={'心愿便签墙'}
    >
      <header className={'wishboard-heading'}>
        <span>
          <MailIcon size={14} />
          <strong>{'心愿便签墙'}</strong>
          {u.length ? (
            <em>
              {u.length}
              {' 枚'}
            </em>
          ) : null}
        </span>
        <button
          type={'button'}
          aria-expanded={d}
          onClick={() => {
            f((j) => !j);
            k('');
          }}
        >
          {d ? <XIcon size={13} /> : <PlusIcon size={13} />}
          <b>{d ? '收起' : '贴一张'}</b>
        </button>
      </header>
      {d ? (
        <form className={'wishboard-form'} onSubmit={A}>
          <input
            value={x}
            onChange={(j) => g(j.target.value)}
            maxLength={20}
            placeholder={'你的昵称（可留空）'}
          />
          <textarea
            value={b}
            onChange={(j) => h(j.target.value)}
            rows={3}
            maxLength={200}
            placeholder={'写下一件想实现的小事……'}
          />
          <footer>
            <div className={'wishboard-colors'} aria-label={'选择便签颜色'}>
              {ih.map((j) => (
                <button
                  key={j}
                  type={'button'}
                  className={j === N ? 'is-selected' : ''}
                  data-color={j}
                  onClick={() => v(j)}
                  aria-label={`${j} 便签`}
                />
              ))}
            </div>
            <button className={'wishboard-submit'} type={'submit'} disabled={_}>
              {_ ? (
                <LoaderCircleIcon size={13} className={'is-spinning'} />
              ) : (
                <SendIcon size={13} />
              )}
              <span>{_ ? '正在贴' : '贴上'}</span>
            </button>
          </footer>
        </form>
      ) : null}
      {B ? <p className={`wishboard-notice${R ? ' is-error' : ''}`}>{B}</p> : null}
      <div className={'wishboard-notes'}>
        {u.length ? (
          u.slice(0, 4).map((j, S) => {
            const T = j.spec ?? {};
            const P = ih.includes(T.color) ? T.color : 'pink';
            return (
              <article
                key={j.metadata?.name ?? `${T.createdAt}-${S}`}
                className={`wishboard-note is-tilt-${S % 5}`}
                data-color={P}
              >
                <span className={'wishboard-sticker'} aria-hidden={'true'}>
                  {T.emotionTag || Mj[P]}
                </span>
                <div>
                  <strong>{T.anonymous ? '匿名旅人' : T.nickname || '匿名旅人'}</strong>
                  <time>{Bj(T.createdAt ?? j.metadata?.creationTimestamp)}</time>
                </div>
                <p>{T.content}</p>
                {T.aiReply ? (
                  <small>
                    {T.emotionTag || '♡'} {T.aiReply}
                  </small>
                ) : null}
              </article>
            );
          })
        ) : (
          <div className={'wishboard-empty'}>
            <span>{'♡'}</span>
            <p>
              {'墙上还空着'}
              <br />
              {'等你贴下第一张心愿'}
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
const useHeroQuotes = createUseHeroQuotes(React);
const Fj = ({ className = 'w-32 h-4 text-rose-400' }) => (
  <svg
    viewBox={'0 0 200 20'}
    className={className}
    fill={'none'}
    stroke={'currentColor'}
    strokeWidth={'5'}
    strokeLinecap={'round'}
    aria-hidden={'true'}
  >
    <path d={'M5,12 Q40,3 90,14 T195,8'} />
  </svg>
);
const HomeHero = ({
  authorName: authorName,
  subtitle: subtitle,
  quotes: quotes,
  themeConfig: themeConfig,
  onScrollDown: onScrollDown,
  quoteConfig = {},
}) => {
  const [heroCycle, setHeroCycle] = React.useState(0);
  const heroQuoteState = useHeroQuotes({
    welcome: `欢迎来到 ${authorName}`,
    enabled: quoteConfig.quoteEnabled === true,
    url: quoteConfig.quoteUrl,
    manual: quotes,
    cycle: heroCycle,
  });
  const f = heroQuoteState.lines;
  const [x, g] = React.useState(0);
  const [b, h] = React.useState('');
  const [N, v] = React.useState(!1);
  React.useEffect(() => {
    const _ = f[x] || '';
    const O = b === _;
    const B = b === '';
    const k = O && !N ? 2500 : N ? 40 : 100;
    const R = window.setTimeout(() => {
      if (!N) {
        O ? v(!0) : h(_.slice(0, b.length + 1));
        return;
      }
      B
        ? (v(!1),
          g((x + 1) % f.length),
          (x + 1) % f.length === 0 &&
            quoteConfig.quoteEnabled === true &&
            !heroQuoteState.loading &&
            setHeroCycle((C) => C + 1))
        : h(_.slice(0, b.length - 1));
    }, k);
    return () => window.clearTimeout(R);
  }, [x, b, N, f, heroQuoteState.loading, quoteConfig.quoteEnabled]);
  return (
    <section
      className={
        'space-typewriter-hero relative w-full flex flex-col items-center justify-center px-4 sm:px-6 select-none overflow-hidden'
      }
    >
      <div
        className={
          'absolute top-28 left-6 sm:left-16 md:left-24 z-20 pointer-events-none hidden sm:block'
        }
      >
        <div
          className={
            'p-3 pb-8 bg-white dark:bg-slate-800 rounded-xl border-2 border-slate-800 shadow-[6px_6px_0px_#f472b6] dark:shadow-[6px_6px_0px_#9d174d] -rotate-12'
          }
        >
          <SerenityHeroPhoto
            url={
              (themeConfig?.heroPolaroid?.realNode ?? themeConfig?.heroPolaroid)?.image?.trim() ||
              ''
            }
            caption={
              (themeConfig?.heroPolaroid?.realNode ?? themeConfig?.heroPolaroid)?.caption ??
              'Summer 2026'
            }
            icon={<ImageIcon className={'w-8 h-8 text-rose-400'} />}
          />
        </div>
      </div>
      <div
        className={
          'absolute top-32 right-6 sm:right-16 md:right-24 z-20 pointer-events-none hidden sm:block'
        }
      >
        <div
          className={
            'p-4 rounded-2xl bg-amber-50 dark:bg-slate-800 border-2 border-slate-800 shadow-[5px_5px_0px_#fbbf24] rotate-12 flex flex-col items-center'
          }
        >
          <div className={'flex gap-1 text-slate-400 text-xs mb-1'}>
            <span>{'~'}</span>
            <span>{'~'}</span>
          </div>
          <div
            className={
              'w-12 h-12 rounded-full bg-amber-400 text-white flex items-center justify-center border-2 border-slate-800 shadow-inner'
            }
          >
            <CoffeeIcon className={'w-6 h-6'} />
          </div>
          <span
            className={'text-[10px] font-black text-slate-700 dark:text-amber-200 font-serif mt-1'}
          >
            {'Lofi Coffee'}
          </span>
        </div>
      </div>
      <div
        className={'absolute bottom-32 left-8 sm:left-20 z-20 pointer-events-none hidden md:block'}
      >
        <div
          className={
            'w-20 h-20 rounded-full bg-slate-900 border-4 border-slate-800 shadow-[4px_4px_0px_#38bdf8] flex items-center justify-center -rotate-6'
          }
        >
          <div
            className={
              'w-8 h-8 rounded-full bg-rose-400 border-2 border-slate-800 flex items-center justify-center text-white'
            }
          >
            <DiscIcon className={'w-4 h-4'} />
          </div>
        </div>
      </div>
      <div
        className={
          'absolute bottom-36 right-8 sm:right-20 z-20 pointer-events-none hidden md:block'
        }
      >
        <div
          className={
            'p-3 rounded-2xl bg-pink-100 dark:bg-slate-800 border-2 border-slate-800 shadow-[5px_5px_0px_#f472b6] rotate-6 flex items-center gap-2'
          }
        >
          <div
            className={
              'w-8 h-8 rounded-full bg-rose-500 text-white flex items-center justify-center border border-slate-800'
            }
          >
            <MailIcon className={'w-4 h-4'} />
          </div>
          <div className={'text-[10px] font-bold text-slate-700 dark:text-pink-200 font-serif'}>
            <div>{'信笺 · 夏日寄语'}</div>
            <div className={'text-[9px] text-rose-400'}>{'来自深秋的风'}</div>
          </div>
        </div>
      </div>
      <div
        className={
          'relative z-10 max-w-4xl w-full mx-auto -translate-y-6 flex flex-col items-center justify-center text-center space-y-4'
        }
      >
        <div
          className={
            'relative min-h-[104px] sm:min-h-[126px] flex flex-col items-center justify-center px-4'
          }
        >
          <h1
            className={
              'max-w-3xl text-2xl sm:text-3xl md:text-4xl lg:text-[42px] font-black text-slate-900 dark:text-pink-100 font-serif leading-relaxed tracking-wide drop-shadow-sm'
            }
          >
            <span>{b}</span>
            <span
              className={
                'inline-block w-2.5 h-8 sm:h-11 ml-2 bg-rose-500 animate-pulse rounded-full align-middle shadow-md'
              }
            />
          </h1>
          <Fj className={'w-56 sm:w-80 h-6 text-rose-400/90 mt-3 drop-shadow-sm'} />
        </div>
      </div>
      <div className={'space-hero-scroll relative z-10 flex flex-col items-center gap-2'}>
        <button
          onClick={() => {
            themeConfig.enableSoundEffects && fn('pop');
            onScrollDown();
          }}
          className={
            'group flex flex-col items-center gap-2 text-slate-700 dark:text-slate-200 hover:text-rose-500 transition-colors cursor-pointer'
          }
        >
          <span className={'text-xs font-black tracking-widest font-serif'}>
            {'向下探索 · 进入小站'}
          </span>
          <ChevronDownIcon
            className={'w-5 h-5 transition-transform duration-200 group-hover:translate-y-1'}
          />
        </button>
      </div>
    </section>
  );
};
const vd = ['零', '壹', '贰', '叁', '肆', '伍', '陆', '柒', '捌', '玖'];
function Oj(n) {
  if (n < 10) return vd[n];
  const r = Math.floor(n / 10);
  const u = n % 10;
  return `${r === 1 ? '' : vd[r]}拾${u === 0 ? '' : vd[u]}`;
}
function jd(n) {
  if (!n) return '';
  const r = n.trim().match(/^(\d{1,2})\s*月/);
  const u = r ? null : new Date(n);
  const c = r ? Number(r[1]) : u && !Number.isNaN(u.getTime()) ? u.getMonth() + 1 : 0;
  return c >= 1 && c <= 12 ? `${Oj(c)}月` : '';
}
function ch(n, r) {
  return n.reduce(
    (u, c) => {
      if (!u) return c;
      const d = Date.parse(r(c) ?? '');
      const f = Date.parse(r(u) ?? '');
      return Number.isFinite(d) && (!Number.isFinite(f) || d > f) ? c : u;
    },
    void 0,
  );
}
const SerenityWallpaper = createWallpaper(React, jsxRuntime);
const SerenityNowWidget = createNowWidget(React, jsxRuntime);
const SerenityHeroPhoto = createHeroPhoto(React, jsxRuntime);
const SerenityHomeFeed = createHomeFeed(React, jsxRuntime, normalizePost);
function HomePage({ runtime: runtime }) {
  const homePosts = currentPosts;
  const { navigate: navigate, openPost: openPost } = runtime;
  const [selectedCategory, setSelectedCategory] = React.useState('全部');
  const [feedLayout, setFeedLayout] = React.useState('double');
  const categoryNames = React.useMemo(
    () => [
      '全部',
      ...Array.from(
        new Set(
          (isHalo
            ? categories.map((category) => category.spec?.displayName)
            : homePosts.map((se) => se.category)
          ).filter(Boolean),
        ),
      ),
    ],
    [homePosts, categories],
  );
  const postCounts = React.useMemo(
    () =>
      categoryNames.reduce(
        (se, F) => ({
          ...se,
          [F]:
            F === '全部'
              ? isHalo
                ? (siteStats?.post ?? haloBootstrap?.listing?.total ?? homePosts.length)
                : homePosts.length
              : isHalo
                ? (categories.find((category) => category.spec?.displayName === F)?.postCount ??
                  categories.find((category) => category.spec?.displayName === F)?.status
                    ?.postCount ??
                  0)
                : homePosts.filter((W) => W.category === F).length,
        }),
        {},
      ),
    [categoryNames],
  );
  const filteredPosts =
    selectedCategory === '全部'
      ? homePosts
      : homePosts.filter((se) => se.category === selectedCategory);
  const pinnedCount = homePosts.filter((se) => se.pinned).length;
  const latestPost = homePosts.slice(0, 5)[0];
  const latestMoment = isHalo
    ? ch(moments, (se) => se.releaseTime)
    : {
        content: '那个蝉鸣很响的下午',
        releaseTime: '07月01日',
      };
  const latestCurio = isHalo
    ? ch(
        curios.filter((se) => se.published),
        (se) => se.updatedAt || se.createdAt || se.occurredAt,
      )
    : {
        title: '旧相机里的夏天',
        updatedAt: '06月17日',
      };
  const featuredTags = tags.slice(0, 12);
  const heroConfig = themeConfig?.homePage;
  const heroKicker = heroConfig?.kicker?.trim() || '写给时间，也写给后来';
  const titleLine1 = heroConfig?.titleLine1?.trim() || '把走远的日子';
  const titleLine2 = heroConfig?.titleLine2?.trim() || '慢慢写回来';
  const signature = themeConfig?.siteSignature?.trim() || siteInfo?.title?.trim() || '';
  const authorName = siteInfo?.title?.trim() || (isHalo ? '' : 'Wangxinyang');
  const avatarUrl = siteLogoUrl(siteInfo, React.useContext(SiteDarkMode));
  const subtitle =
    siteInfo?.subtitle?.trim() || (isHalo ? '' : '收下旧日的光，也认真写此刻的生活。');
  const nowText =
    themeConfig?.sidebarNowText?.trim() ||
    (isHalo ? '' : '愿多年以后，还能从文字里认出今天的自己。');
  const overviewItems = [
    {
      label: '文章',
      value: isHalo ? (siteStats?.post ?? homePosts.length) : 7,
    },
    {
      label: '分类',
      value: isHalo ? (siteStats?.category ?? categories.length) : 3,
    },
    {
      label: '标签',
      value: isHalo ? (siteStats?.tag ?? tags.length) : 16,
    },
  ];
  const visitCount = isHalo ? (siteStats?.visit ?? 0) : 7587;
  const sidebarOrder = orderedComponents(
    themeConfig?.homeSidebarOrder,
    ['profile', 'now', 'overview', 'activity', 'wishboard', 'tags', 'archive'],
    !1,
  );
  const heroEnabled = themeConfig?.homeHeroEnabled ?? !0;
  const socials = socialLinksFor(themeConfig?.socialLinks);
  const scrollToPosts = () => {
    const se = document.querySelector('.home-page .latest');
    const F = se?.closest('.scroll');
    if (!se || !F) return;
    const W = se.closest('.frame')?.querySelector('.header');
    const xe = F.getBoundingClientRect();
    const ke = se.getBoundingClientRect();
    const ae = W ? Math.max(18, W.getBoundingClientRect().bottom - xe.top + 16) : 24;
    const D = F.scrollTop + ke.top - xe.top - ae;
    F.scrollTo({
      top: Math.max(0, D),
      behavior: 'smooth',
    });
  };
  return (
    <div className={'home-page'}>
      {heroEnabled ? (
        <HomeHero
          authorName={authorName || signature || 'Wangxinyang'}
          quoteConfig={heroConfig ?? {}}
          subtitle={heroKicker}
          quotes={[`${titleLine1}，${titleLine2}`]}
          themeConfig={themeConfig}
          onScrollDown={scrollToPosts}
        />
      ) : null}
      <section className={'latest'}>
        <div className={'inspiration-sticker-shell'}>
          <HomeToolbar
            categories={categoryNames}
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
            postCounts={postCounts}
            totalPosts={postCounts[selectedCategory] ?? filteredPosts.length}
            featuredPosts={pinnedCount}
            feedLayout={feedLayout}
            onChangeLayout={setFeedLayout}
            themeConfig={Xd}
          />
        </div>
        <div className={'latest-layout'}>
          <SerenityHomeFeed
            key={selectedCategory}
            posts={filteredPosts}
            layout={feedLayout}
            Card={HomePostCard}
            onOpen={openPost}
            categoryName={
              categories.find((category) => category.spec?.displayName === selectedCategory)
                ?.metadata?.name ||
              homePosts.find((post) => post.category === selectedCategory)?.categoryId ||
              ''
            }
          />
          <BlogSidebar>
            {sidebarOrder.includes('profile') ? (
              <section
                className={'blog-widget widget-profile panel'}
                style={{
                  order: sidebarOrder.indexOf('profile'),
                }}
                aria-label={'个人信息'}
              >
                {avatarUrl ? (
                  <div className={'profile-avatar-wrap'}>
                    <img className={'profile-avatar'} src={avatarUrl} alt={authorName} />
                    <i aria-label={'在线'} />
                  </div>
                ) : (
                  <EmptyState label={'暂无头像'} />
                )}
                {authorName ? (
                  <div className={'profile-copy'}>
                    <strong>{authorName}</strong>
                  </div>
                ) : null}
                {subtitle ? <p>{subtitle}</p> : null}
                {socials.length ? (
                  <nav className={'profile-social-links'} aria-label={'社交链接'}>
                    {socials.map((se) => (
                      <a
                        key={`${se.label}-${se.url}`}
                        href={se.url}
                        target={'_blank'}
                        rel={'noopener noreferrer'}
                        aria-label={se.label}
                        title={se.label}
                      >
                        <ThemeIcon spec={se.iconClass} size={11} />
                      </a>
                    ))}
                  </nav>
                ) : null}
              </section>
            ) : null}
            {sidebarOrder.includes('now') ? (
              <section
                className={'blog-widget widget-now panel'}
                style={{
                  order: sidebarOrder.indexOf('now'),
                }}
                aria-label={'此刻'}
              >
                <header>
                  <ThemeIcon spec={menuIconForPage('moments')} size={14} />
                  <strong>{'此刻'}</strong>
                </header>
                <SerenityNowWidget
                  config={{
                    enabled: nowComponentConfig?.quoteEnabled === true,
                    url: nowComponentConfig?.quoteUrl ?? 'https://uapis.cn/api/v1/saying',
                  }}
                  fallback={nowText}
                />
              </section>
            ) : null}
            {sidebarOrder.includes('overview') ? (
              <section
                className={'blog-widget widget-overview site-overview panel'}
                style={{
                  order: sidebarOrder.indexOf('overview'),
                }}
              >
                <div className={'widget-heading'}>
                  <span className={'widget-heading-icon'}>
                    <ThemeIcon spec={'lucide:compass'} size={13} />
                    <strong>{'站点概览'}</strong>
                  </span>
                  <small>{'持续更新'}</small>
                </div>
                <div className={'site-overview-metrics'}>
                  {overviewItems.map((se) => (
                    <span key={se.label}>
                      <b>{se.value}</b>
                      <small>{se.label}</small>
                    </span>
                  ))}
                </div>
                <footer>
                  <span>{'总浏览量'}</span>
                  <strong>{visitCount.toLocaleString('zh-CN')}</strong>
                </footer>
              </section>
            ) : null}
            {sidebarOrder.includes('activity') ? (
              <section
                className={'blog-widget widget-activity panel'}
                style={{
                  order: sidebarOrder.indexOf('activity'),
                }}
              >
                <header>
                  <ActivityIcon size={13} />
                  <strong>{'最近动态'}</strong>
                </header>
                <div className={'activity-list'}>
                  {latestPost ? (
                    <a
                      href={latestPost.permalink ?? '#'}
                      onClick={(se) => {
                        se.preventDefault();
                        openPost(latestPost);
                      }}
                      title={latestPost.title}
                    >
                      <span className={'activity-item-icon'}>
                        <ThemeIcon spec={menuIconForPage('articles')} size={11} />
                      </span>
                      <span className={'activity-item-title'}>{latestPost.title}</span>
                      <time>{jd(latestPost.publishedAt || latestPost.date)}</time>
                    </a>
                  ) : null}
                  {latestMoment ? (
                    <a
                      href={'/moments'}
                      onClick={(se) => {
                        se.preventDefault();
                        navigate('moments');
                      }}
                      title={latestMoment.content}
                    >
                      <span className={'activity-item-icon'}>
                        <ThemeIcon spec={menuIconForPage('moments')} size={11} />
                      </span>
                      <span className={'activity-item-title'}>{latestMoment.content}</span>
                      <time>{jd(latestMoment.releaseTime)}</time>
                    </a>
                  ) : null}
                  {latestCurio ? (
                    <a
                      href={'/keepsakes'}
                      onClick={(se) => {
                        se.preventDefault();
                        navigate('collection');
                      }}
                      title={latestCurio.title}
                    >
                      <span className={'activity-item-icon'}>
                        <ThemeIcon spec={menuIconForPage('collection')} size={11} />
                      </span>
                      <span className={'activity-item-title'}>{latestCurio.title}</span>
                      <time>
                        {jd(
                          latestCurio.updatedAt ||
                            ('createdAt' in latestCurio ? latestCurio.createdAt : void 0) ||
                            ('occurredAt' in latestCurio ? latestCurio.occurredAt : void 0),
                        )}
                      </time>
                    </a>
                  ) : null}
                  {isHalo && !latestPost && !latestMoment && !latestCurio ? (
                    <EmptyState label={'暂无最近动态'} />
                  ) : null}
                </div>
              </section>
            ) : null}
            {sidebarOrder.includes('wishboard') ? (
              <_DynamicElement8 order={sidebarOrder.indexOf('wishboard')} />
            ) : null}
            {sidebarOrder.includes('tags') ? (
              <section
                className={'blog-widget widget-tag-card panel'}
                style={{
                  order: sidebarOrder.indexOf('tags'),
                }}
              >
                <div className={'widget-heading'}>
                  <span className={'widget-heading-icon'}>
                    <TagIcon size={11} />
                    {'标签云'}
                  </span>
                </div>
                <div className={'capsule-tag-cloud'}>
                  {isHalo ? (
                    featuredTags.length ? (
                      featuredTags.map((se) => (
                        <a key={se.metadata?.name} href={se.status?.permalink ?? '#'}>
                          <span>{se.spec?.displayName}</span>
                          <b>{se.status?.postCount ?? 0}</b>
                        </a>
                      ))
                    ) : (
                      <EmptyState label={'暂无标签数据'} />
                    )
                  ) : (
                    demoRecentComments.map((se) => (
                      <a key={se.name} href={'#'} onClick={(F) => F.preventDefault()}>
                        <span>{se.name}</span>
                        <b>{se.count}</b>
                      </a>
                    ))
                  )}
                </div>
                <a
                  className={'capsule-tag-more'}
                  href={isHalo ? '/tags' : '#'}
                  onClick={(se) => {
                    isHalo || se.preventDefault();
                  }}
                >
                  {'查看更多 '}
                  <b>{'›'}</b>
                </a>
              </section>
            ) : null}
            {sidebarOrder.includes('archive') ? (
              <a
                className={'widget-archive'}
                style={{
                  order: sidebarOrder.indexOf('archive'),
                }}
                href={'/archives'}
                onClick={(se) => {
                  se.preventDefault();
                  navigate('archive');
                }}
              >
                <span>{'浏览时间归档'}</span>
                <small>{'按发布时间整理'}</small>
                <b>{'›'}</b>
              </a>
            ) : null}
          </BlogSidebar>
        </div>
      </section>
    </div>
  );
}
function CustomPage({ runtime: runtime }) {
  const { secondaryPageId: secondaryPageId } = runtime;
  const u = React.useMemo(() => {
    const d = singlePage?.content ?? '';
    if (!d || typeof DOMParser > 'u') return d;
    const f = new DOMParser().parseFromString(d, 'text/html');
    f.querySelectorAll('script, style, base, meta, link[rel="stylesheet"]').forEach((x) =>
      x.remove(),
    );
    f.querySelectorAll('*').forEach((x) => {
      Array.from(x.attributes).forEach((g) => {
        g.name.toLowerCase().startsWith('on') && x.removeAttribute(g.name);
      });
    });
    return f.body.innerHTML;
  }, [singlePage?.content]);
  const c =
    secondaryPageId && secondaryPageId in pageDefinitions ? pageDefinitions[secondaryPageId] : null;
  return (
    <React.Fragment>
      <section className={'simple-page'}>
        <_DynamicElement
          page={'page'}
          icon={<FileTextIcon size={19} />}
          title={runtime.route.page === 'page' ? singlePage?.title || '页面' : (c?.title ?? '')}
        />
        {runtime.route.page === 'page' ? (
          <React.Fragment>
            {singlePage?.cover ? (
              <img className={'simple-page-cover'} src={singlePage.cover} alt={''} />
            ) : null}
            {u ? (
              <div className={'article-body simple-page-content'}>
                <div
                  className={'article-rendered-content'}
                  dangerouslySetInnerHTML={{
                    __html: u,
                  }}
                />
              </div>
            ) : (
              <p>{'这个页面还没有填写内容。'}</p>
            )}
          </React.Fragment>
        ) : (
          <p>{c?.description ?? ''}</p>
        )}
      </section>
    </React.Fragment>
  );
}
function PageView({ runtime: runtime }) {
  switch (runtime.route.page) {
    case 'archive':
      return <ArchivePage runtime={runtime} />;
    case 'articles':
      return <ArticlesPage runtime={runtime} />;
    case 'topics':
      return <SchedulePage runtime={runtime} />;
    case 'series':
      return <BangumiPage runtime={runtime} />;
    case 'index':
      return (
        <React.Fragment>
          <ContentIndexPage runtime={runtime} />
          <SerenityDataPager
            listing={largestPage(
              haloBootstrap?.listing,
              haloBootstrap?.tagPaging,
              haloBootstrap?.categoryPaging,
            )}
            label={'索引分页'}
          />
        </React.Fragment>
      );
    case 'life':
      return <LifePage runtime={runtime} />;
    case 'moments':
      return (
        <React.Fragment>
          <MomentsPage runtime={runtime} />
          <SerenityDataPager listing={haloBootstrap?.moments} label={'片刻分页'} />
        </React.Fragment>
      );
    case 'gallery':
      return <GalleryPage runtime={runtime} />;
    case 'collection':
      return <CollectionPage runtime={runtime} />;
    case 'media':
      return <EquipmentPage runtime={runtime} />;
    case 'tools':
      return <ProjectsPage runtime={runtime} />;
    case 'friends':
      return <NeighborsPage runtime={runtime} />;
    case 'news':
      return <FriendNewsPage runtime={runtime} />;
    case 'links':
      return <LinksPage runtime={runtime} />;
    case 'guestbook':
      return <GuestbookPage runtime={runtime} />;
    case 'about':
      return <AboutPage runtime={runtime} />;
    case 'home':
      return <HomePage runtime={runtime} />;
    default:
      return <CustomPage runtime={runtime} />;
  }
}
function qj(n) {
  const r = Array.from(n.querySelectorAll('h1, h2, h3'));
  if (!r.length) return [];
  const u = Math.min(...r.map((d) => Number(d.tagName.slice(1))));
  const c = new Set();
  return r.flatMap((d, f) => {
    const x = d.textContent?.replace(/\s+/g, ' ').trim();
    if (!x) return [];
    const g = d.id || `article-heading-${f + 1}`;
    let b = g;
    let h = 2;
    for (; c.has(b); ) b = `${g}-${h++}`;
    c.add(b);
    d.id = b;
    const N = Number(d.tagName.slice(1));
    return [
      {
        depth: N - u + 1,
        id: b,
        level: N,
        text: x,
      },
    ];
  });
}
function Vj(n = '') {
  if (!n || typeof DOMParser > 'u') return n;
  const r = new DOMParser().parseFromString(n, 'text/html');
  r.querySelectorAll('script, style, base, meta, link[rel="stylesheet"]').forEach((d) =>
    d.remove(),
  );
  r.querySelectorAll('*').forEach((d) => {
    Array.from(d.attributes).forEach((f) => {
      f.name.toLowerCase().startsWith('on') && d.removeAttribute(f.name);
    });
  });
  Array.from(r.body.querySelectorAll('h1'))
    .flatMap((d) => (d.nextElementSibling?.tagName === 'P' ? [d.nextElementSibling] : []))
    .forEach((d) => d.classList.add('article-lead'));
  r.body.querySelectorAll('strong').forEach((d) => {
    if (d.closest('table')) d.classList.remove('article-inline-emphasis');
    else d.classList.add('article-inline-emphasis');
  });
  r.body.querySelectorAll('table').forEach((table) => {
    // Halo exports percentage columns and an inline 100% minimum, which would
    // override the responsive stylesheet and squeeze the table into the viewport.
    const editorWidth = Math.max(
      0,
      ...Array.from(table.rows, (row) =>
        Array.from(row.cells).reduce(
          (sum, cell) =>
            sum +
            (cell.getAttribute('colwidth') || '')
              .split(',')
              .reduce((width, value) => width + (Number(value) || 0), 0),
          0,
        ),
      ),
    );
    const explicitWidth = [
      table.style.width,
      table.style.minWidth,
      table.getAttribute('width'),
    ].map((value) => (/^\d+(?:\.\d+)?(?:px)?$/.test(value || '') ? parseFloat(value) : 0));
    table.style.minWidth = `${Math.max(640, editorWidth, ...explicitWidth)}px`;
    table.style.tableLayout = 'auto';
    const parent = table.parentElement;
    const wrapper = parent?.matches('.halo-table-wrapper, .article-table-scroll')
      ? parent
      : r.createElement('div');
    wrapper.classList.add('article-table-scroll');
    wrapper.tabIndex = 0;
    wrapper.setAttribute('role', 'region');
    wrapper.setAttribute('aria-label', '文章表格，可横向滚动');
    if (wrapper !== parent) {
      table.before(wrapper);
      wrapper.append(table);
    }
  });
  return r.body.innerHTML;
}
function kd(n, r) {
  if (!n) return;
  const u = Array.from(n.querySelectorAll('a'));
  const c = u.find((g) => g.getAttribute('href') === `#${r}`) ?? null;
  u.forEach((g) => {
    const b = g.getAttribute('href') === `#${r}`;
    g.classList.toggle('active', b);
    b ? g.setAttribute('aria-current', 'location') : g.removeAttribute('aria-current');
  });
  if (!c) return;
  const d = c.getBoundingClientRect();
  const f = n.getBoundingClientRect();
  if (d.top >= f.top && d.bottom <= f.bottom) return;
  const x = d.top - f.top + n.scrollTop;
  n.scrollTop = Math.max(0, x - (n.clientHeight - d.height) / 2);
}
function $j({ contentRef: contentRef }) {
  const [r, u] = React.useState(!1);
  React.useEffect(() => {
    const d = contentRef.current?.closest('.scroll');
    if (!d) return;
    let f = 0;
    const x = () => {
      f ||
        (f = requestAnimationFrame(() => {
          f = 0;
          const g = Math.max(1, d.scrollHeight - d.clientHeight);
          u(d.scrollTop / g >= 0.55);
        }));
    };
    x();
    d.addEventListener('scroll', x, {
      passive: !0,
    });
    return () => {
      cancelAnimationFrame(f);
      d.removeEventListener('scroll', x);
    };
  }, [contentRef]);
  const c = () => {
    const d = contentRef.current?.closest('.scroll');
    d &&
      d.scrollTo({
        top: r ? 0 : d.scrollHeight,
        behavior: 'smooth',
      });
  };
  return (
    <button
      className={`article-edge-jump${r ? ' is-top' : ' is-bottom'}`}
      type={'button'}
      onClick={c}
      aria-label={r ? '回到文章顶部' : '前往文章底部'}
      title={r ? '回到顶部' : '前往底部'}
    >
      {r ? <ArrowUpToLineIcon size={16} /> : <ArrowDownToLineIcon size={16} />}
      <span>{r ? '顶部' : '底部'}</span>
    </button>
  );
}
const SerenityContentImage = createLoadingImage(React, jsxRuntime);
function ArticleDialog({ runtime: runtime }) {
  const {
    selectedPost: selectedPost,
    previousPost: previousPost,
    nextPost: nextPost,
    openPost: openPost,
    closePost: closePost,
  } = runtime;
  const dialogRef = React.useRef(null);
  const contentRef = React.useRef(null);
  const commentsRef = React.useRef(null);
  const tocRef = React.useRef(null);
  const progressBarRef = React.useRef(null);
  const progressTextRef = React.useRef(null);
  const stickySidebarRef = React.useRef(null);
  const isProgrammaticScrollRef = React.useRef(!1);
  const tocScrollTimerRef = React.useRef(null);
  const [headings, setHeadings] = React.useState([]);
  const [copied, setCopied] = React.useState(!1);
  const preparedMarkup = React.useMemo(
    () => prepareArticleImages(Vj(selectedPost?.content)),
    [selectedPost?.content],
  );
  const articleMarkup = React.useMemo(
    () => ({
      __html: preparedMarkup,
    }),
    [preparedMarkup],
  );
  React.useEffect(() => {
    if (selectedPost) return attachArticleImages(contentRef.current);
  }, [selectedPost, preparedMarkup]);
  React.useEffect(() => {
    if (!selectedPost) return;
    const $ = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    dialogRef.current?.focus({
      preventScroll: !0,
    });
    const de = (Y) => {
      Y.key === 'Escape' && closePost();
    };
    window.addEventListener('keydown', de);
    return () => {
      document.body.style.overflow = $;
      window.removeEventListener('keydown', de);
    };
  }, [closePost, selectedPost]);
  React.useEffect(() => {
    const $ = contentRef.current;
    if (!selectedPost || !$) return;
    const de = qj($);
    setHeadings(de);
    setCopied(!1);
  }, [selectedPost]);
  React.useEffect(() => {
    const $ = contentRef.current;
    const de = tocRef.current;
    if (!selectedPost || !$ || !de || !headings.length) return;
    const Y = $.closest('.scroll');
    if (!Y) return;
    let oe = 0;
    const Ce = () => {
      if (isProgrammaticScrollRef.current) return;
      const Ke = Array.from($.querySelectorAll('h1, h2, h3'));
      if (!Ke.length) return;
      const fe = Y.getBoundingClientRect().top + 120;
      let G = Ke[0];
      for (const _e of Ke) {
        if (_e.getBoundingClientRect().top > fe) break;
        G = _e;
      }
      kd(de, G.id);
    };
    const Be = () => {
      oe ||
        (oe = requestAnimationFrame(() => {
          oe = 0;
          Ce();
        }));
    };
    Y.addEventListener('scroll', Be, {
      passive: !0,
    });
    Y.addEventListener('scrollend', Ce, {
      passive: !0,
    });
    window.addEventListener('resize', Be, {
      passive: !0,
    });
    Be();
    return () => {
      cancelAnimationFrame(oe);
      Y.removeEventListener('scroll', Be);
      Y.removeEventListener('scrollend', Ce);
      window.removeEventListener('resize', Be);
    };
  }, [selectedPost, headings]);
  React.useEffect(() => {
    const $ = progressBarRef.current;
    const de = contentRef.current?.closest('.scroll');
    if (!$ || !de) return;
    const Y = () => {
      const oe = Math.max(1, de.scrollHeight - de.clientHeight);
      const Ce = Math.min(1, Math.max(0, de.scrollTop / oe));
      $.style.transform = `scaleX(${Ce.toFixed(4)})`;
      progressTextRef.current && (progressTextRef.current.textContent = `${Math.round(Ce * 100)}%`);
    };
    Y();
    de.addEventListener('scroll', Y, {
      passive: !0,
    });
    return () => {
      de.removeEventListener('scroll', Y);
      $.style.removeProperty('transform');
    };
  }, [selectedPost]);
  React.useLayoutEffect(() => {
    const $ = stickySidebarRef.current;
    const de = tocRef.current;
    const Y = $?.closest('.scroll');
    if (!$ || !de || !Y) return;
    let oe = 0;
    const Ce = () => {
      oe = 0;
      const fe = $.getBoundingClientRect();
      const G = de.getBoundingClientRect();
      const _e = Y.getBoundingClientRect();
      const ye = $.offsetWidth;
      if (!ye || !fe.width) return;
      const Je = fe.width / ye;
      const Qe = getComputedStyle(Y);
      const ja = getComputedStyle($);
      const Pt =
        _e.top + Number.parseFloat(Qe.paddingTop || '0') + Number.parseFloat(ja.top || '0') * Je;
      const Ie = fe.height - G.height;
      const mt = _e.bottom - Pt - Ie - 18;
      const kt = Math.max(150, mt / Je);
      de.style.setProperty('--article-toc-max-height', `${kt}px`);
    };
    const Be = () => {
      oe && cancelAnimationFrame(oe);
      oe = requestAnimationFrame(Ce);
    };
    const Ke = typeof ResizeObserver > 'u' ? null : new ResizeObserver(Be);
    Ke?.observe(Y);
    Ke?.observe($);
    window.addEventListener('resize', Be, {
      passive: !0,
    });
    Be();
    return () => {
      oe && cancelAnimationFrame(oe);
      Ke?.disconnect();
      window.removeEventListener('resize', Be);
      de.style.removeProperty('--article-toc-max-height');
    };
  }, [selectedPost, headings]);
  const scrollToHeading = React.useCallback(($) => {
    tocScrollTimerRef.current !== null && window.clearTimeout(tocScrollTimerRef.current);
    isProgrammaticScrollRef.current = !0;
    kd(tocRef.current, $);
    const de = document.getElementById($);
    const Y = contentRef.current?.closest('.scroll');
    if (!de || !Y) {
      isProgrammaticScrollRef.current = !1;
      return;
    }
    const oe = Y.scrollTop + de.getBoundingClientRect().top - Y.getBoundingClientRect().top - 120;
    const Ce = Y.style.scrollBehavior;
    Y.style.scrollBehavior = 'auto';
    Y.scrollTop = Math.max(0, oe);
    requestAnimationFrame(() => {
      Ce ? (Y.style.scrollBehavior = Ce) : Y.style.removeProperty('scroll-behavior');
    });
    tocScrollTimerRef.current = window.setTimeout(() => {
      isProgrammaticScrollRef.current = !1;
      const Be = Y.getBoundingClientRect().top + 120;
      const Ke = Array.from(contentRef.current?.querySelectorAll('h1, h2, h3') ?? []);
      let fe = Ke[0];
      for (const G of Ke) {
        if (G.getBoundingClientRect().top > Be) break;
        fe = G;
      }
      kd(tocRef.current, fe?.id || $);
      tocScrollTimerRef.current = null;
    }, 260);
  }, []);
  React.useEffect(() => {
    if (!selectedPost || !headings.length || !window.location.hash) return;
    let $ = window.location.hash.slice(1);
    if (!document.getElementById($))
      try {
        const Y = decodeURIComponent($);
        document.getElementById(Y) && ($ = Y);
      } catch {}
    if (!$) return;
    const de = requestAnimationFrame(() => scrollToHeading($));
    return () => cancelAnimationFrame(de);
  }, [scrollToHeading, selectedPost, headings]);
  React.useEffect(
    () => () => {
      tocScrollTimerRef.current !== null && window.clearTimeout(tocScrollTimerRef.current);
    },
    [],
  );
  React.useEffect(() => {
    if (!isHalo || !selectedPost || !commentsRef.current) return;
    return mountPostComments(commentsRef.current, selectedPost);
  }, [selectedPost]);
  if (!selectedPost) return null;
  const authorName = selectedPost.author?.name?.trim() || '未署名作者';
  const authorInitial = Array.from(authorName)[0] || 'S';
  const signature = themeConfig?.siteSignature?.trim() || siteInfo?.title?.trim() || '';
  const sponsorQr = themeConfig?.articleSponsorQr?.trim() || '';
  const sponsorTitle = themeConfig?.articleSponsorTitle?.trim();
  const sponsorHeading = !sponsorTitle || sponsorTitle === '支持作者' ? '赞助作者' : sponsorTitle;
  const sponsorDescription = themeConfig?.articleSponsorDescription?.trim() || '';
  const sidebarOrder = orderedComponents(themeConfig?.postSidebarOrder, ['author', 'toc'], !1);
  const contentOrder = orderedComponents(
    themeConfig?.postContentOrder,
    ['copyright', 'related', 'neighbors', 'comments'],
    !1,
  );
  const relatedLimit = Math.max(1, Math.min(6, Number(themeConfig?.postRelatedCount ?? 3)));
  const relatedPosts = (selectedPost.relatedPosts ?? currentPosts)
    .filter(($) => $.id !== selectedPost.id && $.category === selectedPost.category)
    .slice(0, relatedLimit);
  const copyrightLabel = themeConfig?.postCopyrightLabel?.trim() || '原创文章';
  const licenseName = themeConfig?.postLicenseName?.trim() || '';
  const licenseUrl = themeConfig?.postLicenseUrl?.trim() || '';
  const copyrightStatement = themeConfig?.postCopyrightStatement?.trim() || '';
  const articleUrl = new URL(
    selectedPost.permalink || window.location.pathname,
    window.location.origin,
  ).toString();
  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(articleUrl);
      setCopied(!0);
      window.setTimeout(() => setCopied(!1), 1600);
    } catch {
      setCopied(!1);
    }
  };
  const X = async () => {
    if (navigator.share)
      try {
        await navigator.share({
          title: selectedPost.title,
          text: selectedPost.excerpt,
          url: articleUrl,
        });
        return;
      } catch ($) {
        if ($ instanceof DOMException && $.name === 'AbortError') return;
      }
    await copyLink();
  };
  const ie = (
    <div className={'article-hero-meta'}>
      <span className={'author-dot'}>
        {selectedPost.author?.avatar ? (
          <img src={selectedPost.author.avatar} alt={''} />
        ) : (
          authorInitial
        )}
      </span>
      <strong>
        <span>{'@'}</span>
        {authorName}
      </strong>
      <span>
        <Clock3Icon size={11} />
        {selectedPost.readTime}
      </span>
      <span>
        <EyeIcon size={11} />
        {selectedPost.views}
        {' 次阅读'}
      </span>
      <span>
        <MessageCircleIcon size={11} />
        {selectedPost.comments}
        {' 条回应'}
      </span>
    </div>
  );
  return (
    <div
      className={'article-modal-backdrop'}
      onMouseDown={($) => {
        $.target === $.currentTarget && closePost();
      }}
    >
      <section
        className={'article-detail-modal'}
        ref={dialogRef}
        role={'dialog'}
        aria-modal={'true'}
        aria-label={selectedPost.title}
        tabIndex={-1}
      >
        <header className={'article-modal-toolbar'}>
          <div className={'article-modal-window'}>
            <span />
            <span />
            <span />
            <strong>{'心愿便签 · 文章漫游'}</strong>
          </div>
          <div className={'article-modal-actions'}>
            <button
              type={'button'}
              onClick={() => {
                X();
              }}
              aria-label={'分享文章'}
            >
              <Share2Icon size={15} />
            </button>
            <button
              className={'article-modal-close'}
              type={'button'}
              onClick={closePost}
              aria-label={'关闭文章'}
            >
              <XIcon size={16} />
            </button>
          </div>
        </header>
        <div className={'article-modal-scroll scroll'}>
          <section className={'article-page'}>
            <header
              className={selectedPost.cover ? 'article-hero has-cover' : 'article-hero no-cover'}
            >
              {selectedPost.cover ? (
                <figure className={'article-cover'}>
                  <Tape className={'article-cover-tape article-cover-tape-left'} />
                  <Tape className={'article-cover-tape article-cover-tape-right'} />
                  <SerenityContentImage
                    src={selectedPost.cover}
                    alt={''}
                    className={'serenity-article-cover-image'}
                  />
                  <figcaption>
                    <div className={'article-cover-kicker'}>
                      <span>{selectedPost.category}</span>
                      <time>{selectedPost.date}</time>
                    </div>
                    <div className={'article-cover-reading'}>
                      <Clock3Icon size={12} />
                      <span>{selectedPost.readTime}</span>
                      <EyeIcon size={12} />
                      <span>
                        {selectedPost.views}
                        {' 阅读'}
                      </span>
                    </div>
                    <div className={'article-cover-summary'}>
                      <h1>{selectedPost.title}</h1>
                      {ie}
                    </div>
                  </figcaption>
                </figure>
              ) : (
                <React.Fragment>
                  <div className={'article-kicker'}>
                    <span>{selectedPost.category}</span>
                    <i />
                    <time>{selectedPost.date}</time>
                  </div>
                  <h1>{selectedPost.title}</h1>
                  <p>{selectedPost.excerpt}</p>
                  {ie}
                </React.Fragment>
              )}
            </header>
            <div className={'article-layout'}>
              <article className={'article-body'}>
                <div className={'article-content-surface'} ref={contentRef}>
                  {preparedMarkup ? (
                    <div
                      className={'article-rendered-content'}
                      dangerouslySetInnerHTML={articleMarkup}
                    />
                  ) : (
                    <Gj />
                  )}
                </div>
                <div className={'article-end-stack'}>
                  {contentOrder.includes('copyright') && (
                    <section
                      className={'article-endmatter'}
                      style={{
                        order: contentOrder.indexOf('copyright'),
                      }}
                      aria-label={'文章版权信息'}
                    >
                      <header>
                        <span className={'article-original'} aria-label={copyrightLabel}>
                          <svg viewBox={'0 0 1024 1024'} aria-hidden={'true'}>
                            <path
                              d={
                                'M512 179.712c190.976 0 346.112 155.136 346.112 346.112s-155.136 346.112-346.112 346.112-346.112-155.136-346.112-346.112S321.024 179.712 512 179.712m0-81.92c-236.544 0-428.032 191.488-428.032 428.032s191.488 428.032 428.032 428.032c236.544 0 428.032-191.488 428.032-428.032S748.544 97.792 512 97.792z'
                              }
                            />
                            <path
                              d={
                                'M517.12 767.488c-133.12 0-241.664-108.544-241.664-241.664 0-133.12 108.544-241.664 241.664-241.664 60.928 0 119.296 22.528 163.84 64 15.36 14.336 16.384 38.912 2.048 54.272-14.336 15.36-38.912 16.384-54.272 2.048-30.72-28.16-70.144-43.52-111.616-43.52-91.136 0-164.864 73.728-164.864 164.864s73.728 164.864 164.864 164.864c41.472 0 81.408-15.36 111.616-43.52 15.36-14.336 39.936-13.312 54.272 2.048s13.312 39.936-2.048 54.272c-45.056 41.472-102.912 64-163.84 64z'
                              }
                            />
                          </svg>
                        </span>
                        <div>
                          <small>{copyrightLabel}</small>
                          <strong>{selectedPost.title}</strong>
                        </div>
                      </header>
                      {selectedPost.tags.length > 0 && (
                        <div className={'article-end-tags'}>
                          {selectedPost.tags.map(($) => (
                            <span key={$}>
                              <TagIcon size={9} />
                              {'#'}
                              {$}
                            </span>
                          ))}
                        </div>
                      )}
                      <div className={'article-copyright-row'}>
                        <Link2Icon size={12} />
                        <span>{'本文链接'}</span>
                        <a href={articleUrl}>{selectedPost.title}</a>
                      </div>
                      {(licenseName || copyrightStatement) && (
                        <div className={'article-copyright-row'}>
                          <span className={'article-license-mark'}>{'CC'}</span>
                          <p>
                            {licenseName ? (
                              <React.Fragment>
                                {'本文采用 '}
                                {licenseUrl ? (
                                  <a href={licenseUrl} target={'_blank'} rel={'noreferrer'}>
                                    {licenseName}
                                  </a>
                                ) : (
                                  <strong>{licenseName}</strong>
                                )}
                                {' 许可协议。'}
                              </React.Fragment>
                            ) : null}
                            {copyrightStatement ? ` ${copyrightStatement}` : null}
                          </p>
                        </div>
                      )}
                      {signature ? <em className={'article-signature-mark'}>{signature}</em> : null}
                    </section>
                  )}
                  {contentOrder.includes('related') && relatedPosts.length > 0 && (
                    <section
                      className={'article-related panel'}
                      style={{
                        order: contentOrder.indexOf('related'),
                      }}
                      aria-label={'相关文章'}
                    >
                      <header>
                        <strong>{'继续阅读'}</strong>
                        <span>
                          {relatedPosts.length}
                          {' 篇相关文章'}
                        </span>
                      </header>
                      <div>
                        {relatedPosts.map(($) => (
                          <a
                            key={$.id}
                            href={$.permalink ?? '#'}
                            onClick={(de) => {
                              de.preventDefault();
                              openPost($);
                            }}
                          >
                            <span>
                              <small>{$.category}</small>
                              <strong>{$.title}</strong>
                            </span>
                            <ArrowUpRightIcon size={13} />
                          </a>
                        ))}
                      </div>
                    </section>
                  )}
                  {contentOrder.includes('neighbors') && (
                    <nav
                      className={'article-neighbors'}
                      style={{
                        order: contentOrder.indexOf('neighbors'),
                      }}
                      aria-label={'相邻文章'}
                    >
                      {previousPost ? (
                        <a
                          href={`#post-${previousPost.id}`}
                          onClick={($) => {
                            $.preventDefault();
                            openPost(previousPost);
                          }}
                        >
                          <small>{'上一篇'}</small>
                          <span>{previousPost.title}</span>
                        </a>
                      ) : (
                        <span />
                      )}
                      {nextPost ? (
                        <a
                          href={`#post-${nextPost.id}`}
                          onClick={($) => {
                            $.preventDefault();
                            openPost(nextPost);
                          }}
                        >
                          <small>{'下一篇'}</small>
                          <span>{nextPost.title}</span>
                        </a>
                      ) : (
                        <span />
                      )}
                    </nav>
                  )}
                  {contentOrder.includes('comments') && isHalo && (
                    <section
                      className={'article-comments'}
                      style={{
                        order: contentOrder.indexOf('comments'),
                      }}
                      aria-label={'文章评论区'}
                    >
                      <header>
                        <span>
                          <MessageCircleIcon size={15} />
                          <strong>{'评论'}</strong>
                        </span>
                        <small>
                          {selectedPost.comments}
                          {' 条回应'}
                        </small>
                      </header>
                      <div
                        className={'halo-comment-host'}
                        ref={commentsRef}
                        suppressHydrationWarning={!0}
                      />
                    </section>
                  )}
                </div>
              </article>
              {sidebarOrder.length > 0 && (
                <div className={'article-side-stack shell-sticky'} ref={stickySidebarRef}>
                  {sidebarOrder.includes('author') && (
                    <section
                      className={'article-author-flip'}
                      style={{
                        order: sidebarOrder.indexOf('author'),
                      }}
                      aria-label={'作者与赞助信息'}
                      tabIndex={0}
                    >
                      <span className={'article-author-flip-inner'}>
                        <span className={'article-author-face article-author-front'}>
                          <span className={'article-author-avatar'}>
                            {selectedPost.author?.avatar ? (
                              <img src={selectedPost.author.avatar} alt={''} />
                            ) : (
                              authorInitial
                            )}
                          </span>
                          <span className={'article-author-copy'}>
                            <small>{'本文作者'}</small>
                            <strong>{authorName}</strong>
                          </span>
                        </span>
                        <span className={'article-author-face article-author-back'}>
                          {sponsorQr ? (
                            <span className={'article-sponsor-qr'}>
                              <img src={sponsorQr} alt={'赞助二维码'} />
                            </span>
                          ) : null}
                          <span className={'article-author-copy'}>
                            <small>
                              <HeartIcon size={9} />
                              {'THANK YOU'}
                            </small>
                            <strong>{sponsorHeading}</strong>
                            {sponsorDescription ? <em>{sponsorDescription}</em> : null}
                          </span>
                        </span>
                      </span>
                    </section>
                  )}
                  {sidebarOrder.includes('toc') && (
                    <aside
                      className={'article-toc'}
                      style={{
                        order: sidebarOrder.indexOf('toc'),
                      }}
                    >
                      <div className={'toc-title'}>
                        <span>
                          <ListIcon size={15} />
                          <b>{'本文目录'}</b>
                        </span>
                        <small>{'TOC'}</small>
                      </div>
                      {headings.length > 0 ? (
                        <nav ref={tocRef}>
                          {headings.map(($) => (
                            <a
                              key={$.id}
                              href={`#${$.id}`}
                              data-depth={$.depth}
                              data-level={$.level}
                              onClick={(de) => {
                                de.preventDefault();
                                scrollToHeading($.id);
                              }}
                            >
                              <span className={'toc-level-marker'} aria-hidden={'true'}>
                                {$.depth === 1 ? <Jt className={'toc-paw-icon'} /> : null}
                              </span>
                              <b>{$.text}</b>
                            </a>
                          ))}
                        </nav>
                      ) : (
                        <p className={'toc-empty'}>{'正文暂无章节标题'}</p>
                      )}
                    </aside>
                  )}
                  {sidebarOrder.includes('toc') && (
                    <section
                      className={'article-reading-progress'}
                      style={{
                        order: sidebarOrder.indexOf('toc') + 1,
                      }}
                      aria-label={'文章阅读进度'}
                    >
                      <header>
                        <span>{'阅读进度'}</span>
                        <b ref={progressTextRef}>{'0%'}</b>
                      </header>
                      <i>
                        <em ref={progressBarRef} />
                      </i>
                      <button
                        className={'toc-share'}
                        type={'button'}
                        onClick={() => {
                          copyLink();
                        }}
                      >
                        {copied ? <CheckIcon size={12} /> : <Link2Icon size={12} />}
                        <span>{copied ? '链接已复制' : '复制文章链接'}</span>
                      </button>
                    </section>
                  )}
                </div>
              )}
            </div>
            <$j contentRef={contentRef} />
          </section>
        </div>
      </section>
    </div>
  );
}
function Gj() {
  return (
    <React.Fragment>
      <p className={'article-lead'}>
        {
          '真正耐看的页面，往往不会在第一眼把所有技巧都展示出来。它更像一段有呼吸的叙述，让内容、间距和动作在阅读过程中慢慢建立关系。'
        }
      </p>
      <section>
        <div className={'article-section-mark'}>
          <span>{'01'}</span>
          <i />
        </div>
        <h2>{'从内容本身开始'}</h2>
        <p>
          {
            '设计文章页面时，最先确定的不应该是装饰，而是阅读顺序。标题负责建立期待，导语交代上下文，正文再逐层展开。'
          }
        </p>
        <h3>{'让信息拥有层次'}</h3>
        <p>
          {
            '当信息层级足够清楚，视觉就不需要不断强调自己。留白不再是空缺，而成为段落之间自然的停顿。'
          }
        </p>
        <h4>{'保留阅读的呼吸'}</h4>
        <p>{'正文、图片与引用之间保持稳定节奏，长时间阅读也不会显得拥挤。'}</p>
      </section>
      <blockquote className={'article-quote'}>
        <QuoteIcon size={18} />
        <p>{'真正留下来的，常常不是那天发生了什么，而是风吹过来时，我们恰好站在谁的身边。'}</p>
        <cite>{'写在某个夏夜之后'}</cite>
      </blockquote>
      <section>
        <div className={'article-section-mark'}>
          <span>{'02'}</span>
          <i />
        </div>
        <h2>{'让细节保持安静'}</h2>
        <p>{'边框、阴影、圆角和动效都应该服务于结构。它们可以被感受到，却不必被立即注意。'}</p>
      </section>
    </React.Fragment>
  );
}
function useMemoryCarousel({
  active: active,
  index: index,
  itemCount: itemCount,
  interval = 5e3,
  setIndex: setIndex,
}) {
  React.useEffect(() => {
    if (!active || itemCount < 2) return;
    const f = window.setTimeout(() => {
      setIndex((x) => (x + 1) % itemCount);
    }, interval);
    return () => window.clearTimeout(f);
  }, [active, index, interval, itemCount, setIndex]);
}
function SiteHeader({
  hideLoginButton = false,
  avatar: avatar,
  auth: auth,
  dark: dark,
  siteTitle: siteTitle,
  siteSubtitle: siteSubtitle,
  siteBadge: siteBadge,
  onHome: onHome,
  onToggleTheme: onToggleTheme,
}) {
  const [b, h] = React.useState(isHalo);
  const [N, v] = React.useState('');
  const [_, O] = React.useState({
    authenticated: auth.authenticated === !0,
    username: auth.username?.trim() || '',
    displayName: auth.username?.trim() || '',
    avatar: '',
  });
  React.useEffect(() => {
    if (!isHalo || hideLoginButton) {
      h(!1);
      return;
    }
    const R = new AbortController();
    fetch('/apis/api.console.halo.run/v1alpha1/users/-', {
      credentials: 'same-origin',
      headers: {
        Accept: 'application/json',
      },
      signal: R.signal,
    })
      .then(async (C) => {
        const A = C.headers.get('content-type') || '';
        if (!C.ok || !A.includes('application/json')) {
          O({
            authenticated: !1,
            username: '',
            displayName: '',
            avatar: '',
          });
          return;
        }
        const j = await C.json();
        const S = j.metadata?.name?.trim() || auth.username?.trim() || '';
        O({
          authenticated: !0,
          username: S,
          displayName: j.spec?.displayName?.trim() || S,
          avatar: j.spec?.avatar?.trim() || '',
        });
      })
      .catch((C) => {
        (C instanceof DOMException && C.name === 'AbortError') ||
          O((A) => ({
            ...A,
            authenticated: auth.authenticated === !0,
          }));
      })
      .finally(() => {
        R.signal.aborted || h(!1);
      });
    return () => R.abort();
  }, [auth.authenticated, auth.username, hideLoginButton]);
  const B = () => {
    b || window.location.assign('/console/dashboard');
  };
  const k = (R) => {
    R.preventDefault();
    const C = N.trim();
    openHeaderSearch(C);
  };
  return (
    <header className={'header panel space-crafted-header'}>
      <div className={'brand'}>
        <button className={'brand-home'} type={'button'} onClick={onHome} aria-label={'返回首页'}>
          <span className={'mark brand-avatar'}>
            {avatar ? (
              <img src={avatar} alt={siteTitle} />
            ) : (
              <span aria-hidden={'true'}>{siteTitle.slice(0, 1)}</span>
            )}
            <i className={'space-brand-paw'} aria-hidden={'true'}>
              <Jt />
            </i>
          </span>
        </button>
        <span>
          <span className={'space-brand-title'}>
            <strong>{siteTitle}</strong>
            <em>{siteBadge}</em>
          </span>
          <small>{siteSubtitle}</small>
        </span>
      </div>
      <div className={'header-spacer'} aria-hidden={'true'} />
      <HeaderTools>
        <form className={'space-header-search'} role={'search'} onSubmit={k}>
          <SearchIcon size={13} />
          <input
            value={N}
            readOnly={!0}
            onClick={() => openHeaderSearch('')}
            onKeyDown={(R) => {
              if (R.key === 'Enter' || R.key === ' ') {
                R.preventDefault();
                openHeaderSearch('');
              }
            }}
            aria-label={'搜索博文或标签'}
            placeholder={'搜索博文 / 标签...'}
          />
        </form>
        <LanguageSwitcher
          enabled={themeConfig?.headerBrand?.languageSwitcherEnabled === true}
          defaultLanguage={themeConfig?.headerBrand?.languageSwitcherDefault || 'original'}
        />
        {!hideLoginButton ? (
          <button
            className={`round account-entry${_.authenticated ? ' is-authenticated' : ''}${b ? ' is-checking' : ''}`}
            type={'button'}
            onClick={B}
            aria-label={_.authenticated ? '进入管理后台' : '登录'}
            title={_.authenticated ? _.displayName || _.username : '登录'}
            disabled={b}
          >
            {_.authenticated ? (
              _.avatar ? (
                <img src={_.avatar} alt={''} referrerPolicy={'no-referrer'} />
              ) : (
                <UserRoundIcon size={17} />
              )
            ) : b ? (
              <LoaderCircleIcon size={16} />
            ) : (
              <LogInIcon size={17} />
            )}
            <span className="header-tool-label">{_.authenticated ? '管理后台' : '登录'}</span>
          </button>
        ) : null}
        <span
          className={'theme-roaming-anchor'}
          data-theme-roaming-anchor={!0}
          aria-label={'主题漫游入口'}
          onClick={(event) => {
            if (event.target === event.currentTarget) window.ThemeRoaming?.toggle?.();
          }}
        />
        <button
          className={'round appearance-toggle'}
          type={'button'}
          onClick={onToggleTheme}
          aria-label={'切换主题'}
        >
          {dark ? <SunIcon size={17} /> : <MoonIcon size={17} />}
          <span className="header-tool-label">{dark ? '切换亮色' : '切换暗色'}</span>
        </button>
      </HeaderTools>
    </header>
  );
}
function formatFooterDate(n) {
  if (!n) return '';
  const r = new Date(n).getTime();
  if (!Number.isFinite(r)) return '';
  const u = Math.floor(Math.max(0, Date.now() - r) / 1e3);
  const c = Math.floor(u / 86400);
  const d = Math.floor((u % 86400) / 3600);
  const f = Math.floor((u % 3600) / 60);
  const x = u % 60;
  return `${c}天 ${d}时 ${f}分 ${x}秒`;
}
const SerenityOnlineFooter = createOnlineFooter(React, jsxRuntime);
function SiteFooter() {
  const n = String(new Date().getFullYear());
  const r = themeConfig?.footerStartYear?.trim();
  const u = r && r !== n ? `${r} - ${n}` : n;
  const c = siteInfo?.title?.trim() || 'Nuonuo';
  const d = siteInfo?.url?.trim() || '/';
  const f = themeConfig?.footerCopyrightEnabled ?? !0;
  const x = themeConfig?.footerShowPoweredBy ?? !0;
  const g = themeConfig?.footerPoweredLabel?.trim() || 'Powered by';
  const b = themeConfig?.footerPlatformName?.trim() || 'Halo';
  const h = themeConfig?.footerPlatformUrl?.trim() || '';
  const N = themeConfig?.footerThemeName?.trim() || 'Nuonuo';
  const v = themeConfig?.footerThemeUrl?.trim() || '';
  const _ = themeConfig?.footerIcpEnabled ? themeConfig.footerIcp?.trim() : '';
  const O = themeConfig?.footerPoliceEnabled ? themeConfig.footerPoliceRecord?.trim() : '';
  const B =
    themeConfig?.footerUptimeEnabled === !1 ? '' : themeConfig?.footerBuildStartedAt?.trim();
  const [k, R] = React.useState(() => formatFooterDate(B));
  const C = React.useMemo(() => O?.replace(/\D/g, '') || '', [O]);
  React.useEffect(() => {
    R(formatFooterDate(B));
    if (!B) return;
    const A = window.setInterval(() => R(formatFooterDate(B)), 1e3);
    return () => window.clearInterval(A);
  }, [B]);
  return (
    <footer className={'space-crafted-footer'}>
      <div className={'space-crafted-footer-shell'}>
        <div className={'space-crafted-footer-content'}>
          <div className={'space-crafted-footer-primary'}>
            {f ? (
              <span className={'space-crafted-footer-copyright space-crafted-footer-pill'}>
                {'© '}
                <strong>{u}</strong> <a href={d}>{c}</a>
              </span>
            ) : null}
            {f && x ? (
              <span className={'space-crafted-footer-separator'} aria-hidden={'true'}>
                <PawPrintIcon />
              </span>
            ) : null}
            {x ? (
              <span className={'space-crafted-footer-powered'}>
                <span>{g}</span>
                {h ? (
                  <a
                    className={'space-crafted-footer-pill'}
                    href={h}
                    target={'_blank'}
                    rel={'noreferrer'}
                  >
                    {b}
                  </a>
                ) : (
                  <strong className={'space-crafted-footer-pill'}>{b}</strong>
                )}
                <span>{'&'}</span>
                {v ? (
                  <a
                    className={'space-crafted-footer-pill'}
                    href={v}
                    target={'_blank'}
                    rel={'noreferrer'}
                  >
                    {N}
                  </a>
                ) : (
                  <strong className={'space-crafted-footer-pill'}>{N}</strong>
                )}
              </span>
            ) : null}
            {k ? (
              <span className={'space-crafted-footer-stat'}>
                <Clock3Icon aria-hidden={'true'} />
                <span>{'建站'}</span>
                <strong>{k}</strong>
              </span>
            ) : null}
            {_ ? (
              <a
                href={'https://beian.miit.gov.cn/'}
                target={'_blank'}
                rel={'noreferrer'}
                className={'space-crafted-footer-record'}
              >
                {themeConfig?.footerIcpIcon?.trim() ? (
                  <img
                    src={themeConfig.footerIcpIcon.trim()}
                    alt={''}
                    width={16}
                    height={16}
                    loading={'eager'}
                    decoding={'async'}
                    style={{
                      width: 16,
                      height: 16,
                      objectFit: 'contain',
                      flexShrink: 0,
                    }}
                  />
                ) : (
                  <ShieldCheckIcon aria-hidden={'true'} />
                )}
                {_}
              </a>
            ) : null}
            {O ? (
              <a
                href={
                  C
                    ? `https://beian.mps.gov.cn/#/query/webSearch?code=${C}`
                    : 'https://beian.mps.gov.cn/#/query/webSearch'
                }
                target={'_blank'}
                rel={'noreferrer'}
                className={'space-crafted-footer-record'}
              >
                {themeConfig?.footerPoliceIcon?.trim() ? (
                  <img
                    src={themeConfig.footerPoliceIcon.trim()}
                    alt={''}
                    width={16}
                    height={16}
                    loading={'eager'}
                    decoding={'async'}
                    style={{
                      width: 16,
                      height: 16,
                      objectFit: 'contain',
                      flexShrink: 0,
                    }}
                  />
                ) : (
                  <LandmarkIcon aria-hidden={'true'} />
                )}
                {O}
              </a>
            ) : null}
          </div>
          <div className={'space-crafted-footer-secondary'}>
            {themeConfig?.footerVisitorEnabled ? <SerenityOnlineFooter /> : null}
            {themeConfig?.footerCloudEnabled && themeConfig?.footerCloudName?.trim()
              ? jsxRuntime.jsxs(themeConfig?.footerCloudUrl?.trim() ? 'a' : 'span', {
                  className: 'space-crafted-footer-record',
                  href: themeConfig?.footerCloudUrl?.trim() || void 0,
                  target: themeConfig?.footerCloudUrl?.trim() ? '_blank' : void 0,
                  rel: themeConfig?.footerCloudUrl?.trim() ? 'noopener noreferrer' : void 0,
                  children: [
                    themeConfig?.footerCloudIcon?.trim() ? (
                      <img
                        src={themeConfig?.footerCloudIcon?.trim()}
                        alt={''}
                        width={16}
                        height={16}
                        loading={'eager'}
                        decoding={'async'}
                        style={{
                          width: 16,
                          height: 16,
                          objectFit: 'contain',
                          flexShrink: 0,
                        }}
                      />
                    ) : null,
                    themeConfig?.footerCloudName?.trim(),
                  ],
                })
              : null}
            {themeConfig?.footerAcceleratorEnabled && themeConfig?.footerAcceleratorName?.trim()
              ? jsxRuntime.jsxs(themeConfig?.footerAcceleratorUrl?.trim() ? 'a' : 'span', {
                  className: 'space-crafted-footer-record',
                  href: themeConfig?.footerAcceleratorUrl?.trim() || void 0,
                  target: themeConfig?.footerAcceleratorUrl?.trim() ? '_blank' : void 0,
                  rel: themeConfig?.footerAcceleratorUrl?.trim() ? 'noopener noreferrer' : void 0,
                  children: [
                    themeConfig?.footerAcceleratorIcon?.trim() ? (
                      <img
                        src={themeConfig?.footerAcceleratorIcon?.trim()}
                        alt={''}
                        width={16}
                        height={16}
                        loading={'eager'}
                        decoding={'async'}
                        style={{
                          width: 16,
                          height: 16,
                          objectFit: 'contain',
                          flexShrink: 0,
                        }}
                      />
                    ) : null,
                    themeConfig?.footerAcceleratorName?.trim(),
                  ],
                })
              : null}
            <span className={'space-crafted-footer-promise'}>
              <BadgeCheckIcon aria-hidden={'true'} />
              <strong>{'十年之约'}</strong>
            </span>
            {themeConfig?.footerVisitsEnabled !== false && siteStats?.visit != null ? (
              <span className={'space-crafted-footer-visit'}>
                <FootprintsIcon aria-hidden={'true'} />
                <strong>{siteStats.visit.toLocaleString()}</strong>
                <span>{'访问'}</span>
              </span>
            ) : null}
          </div>
        </div>
      </div>
    </footer>
  );
}
const pageTransitionVariants = {
  enter: (n) => ({
    opacity: 0.58,
    x: n * 34,
  }),
  center: {
    opacity: 1,
    x: 0,
  },
  exit: (n) => ({
    opacity: 0.42,
    x: n * -22,
  }),
};
const loadMotionFeatures = () =>
  import('../runtime/motion-features.js').then((module) => module.default);
function PageTransition({
  children: children,
  className: className,
  direction: direction,
  motionLevel: motionLevel,
  sliceKey: sliceKey,
  viewportRef: viewportRef,
}) {
  const x = useReducedMotion();
  const g = motionLevel === 'none' || x;
  const b = motionLevel === 'subtle' ? 0.18 : 0.32;
  return (
    <LazyMotion features={loadMotionFeatures} strict={!0}>
      <AnimatePresence initial={!1} mode={g ? 'sync' : 'wait'} custom={direction}>
        <Motion.div
          key={sliceKey}
          className={className}
          custom={direction}
          initial={g ? !1 : 'enter'}
          animate={'center'}
          exit={g ? void 0 : 'exit'}
          ref={viewportRef}
          variants={g ? void 0 : pageTransitionVariants}
          transition={{
            duration: g ? 0 : b,
            ease: [0.22, 0.61, 0.36, 1],
          }}
        >
          {children}
        </Motion.div>
      </AnimatePresence>
    </LazyMotion>
  );
}
const historyStateFor = (n) =>
  n.page === 'post'
    ? {
        serenityLumen: !0,
        page: 'post',
        postId: n.post.id,
      }
    : {
        serenityLumen: !0,
        page: n.page,
      };
function pageTitle(n, r) {
  if (n.page === 'post') return `${n.post.title} · ${r}`;
  if (n.page === 'home') return r;
  if (n.page === 'page') return `${singlePage?.title || '页面'} · ${r}`;
  const u = {
    articles: themeConfig?.articlesPage?.title,
    archive: themeConfig?.archivePage?.title,
    topics: themeConfig?.topicsPage?.title,
    series: themeConfig?.seriesPage?.title,
    index: themeConfig?.indexPage?.title,
    life: themeConfig?.lifePage?.title,
    moments: themeConfig?.momentsPage?.title,
    gallery: themeConfig?.galleryPage?.title,
    collection: themeConfig?.collectionPage?.title,
    media: themeConfig?.equipmentPage?.title,
    tools: themeConfig?.projectsPage?.title,
    friends: themeConfig?.neighborsPage?.title,
    news: themeConfig?.starNewsPage?.title,
    links: themeConfig?.linksPage?.title,
    guestbook: themeConfig?.guestbookPage?.title,
    about: themeConfig?.profilePageTitle,
  };
  const c = n.page === 'archive' ? '归档' : pageDefinitions[n.page].title;
  return `${u[n.page]?.trim() || c} · ${r}`;
}
function navigationOrder(n) {
  const r = n.page === 'post' ? 'articles' : n.page;
  const u = navigationItems.findIndex(
    (f) => f.target === r || f.children?.some((x) => x.target === r),
  );
  if (u < 0) return Number.MAX_SAFE_INTEGER;
  const d = navigationItems[u].children?.findIndex((f) => f.target === r) ?? -1;
  return u * 100 + d + 1;
}
function ThemeApp() {
  const n = React.useRef(null);
  n.current || (n.current = initialRoute(currentPosts));
  const [darkMode, setDarkMode] = React.useState(() => {
    try {
      const ce = window.localStorage.getItem('serenity-lumen-color-mode');
      if (ce === 'dark') return !0;
      if (ce === 'light') return !1;
    } catch {}
    return themeConfig?.defaultTheme === 'dark'
      ? !0
      : themeConfig?.defaultTheme === 'light'
        ? !1
        : window.matchMedia('(prefers-color-scheme: dark)').matches;
  });
  const [route, setRoute] = React.useState(() =>
    n.current?.page === 'post'
      ? {
          page: 'articles',
        }
      : (n.current ?? {
          page: 'home',
        }),
  );
  const [selectedPost, setSelectedPost] = React.useState(() =>
    n.current?.page === 'post' ? n.current.post : null,
  );
  const [pageDirection, setPageDirection] = React.useState(1);
  const [openRail, setOpenRail] = React.useState(null);
  const [hoveredMenu, setHoveredMenu] = React.useState(null);
  const [guestbookDraft, setGuestbookDraft] = React.useState('');
  const [guestbookNickname, setGuestbookNickname] = React.useState('');
  const [guestbookMessages, setGuestbookMessages] = React.useState([...demoGuestbookNotes]);
  const [isMemoryTrackPlaying, setIsMemoryTrackPlaying] = React.useState(!1);
  const [memorySlideIndex, setMemorySlideIndex] = React.useState(0);
  const pageScrollRef = React.useRef(null);
  const backgroundLocation = React.useRef(
    window.location.pathname + window.location.search + window.location.hash,
  );
  const backgroundReady = React.useRef(n.current?.page !== 'post');
  const articleOrigin = React.useRef(null);
  const viewportRef = React.useRef(null);
  const railTimerRef = React.useRef(null);
  const pageRequestRef = React.useRef(null);
  const articleReturnUrlRef = React.useRef(
    n.current?.page === 'post' ? pageHref('articles') || '/inkstream' : null,
  );
  const momentsYearTrackRef = React.useRef(null);
  const momentsActiveMonthRef = React.useRef(null);
  const De = route.page === 'post' ? 'articles' : route.page;
  const se = `${window.location.pathname.replace(/\/$/, '') || '/'}${window.location.search}`;
  const F = (ce) => {
    if (!ce || ce.startsWith('#')) return !1;
    try {
      const ve = new URL(ce, window.location.origin);
      return ve.origin !== window.location.origin
        ? !1
        : `${ve.pathname.replace(/\/$/, '') || '/'}${ve.search}` === se;
    } catch {
      return !1;
    }
  };
  // Custom pages share the route type "page"; only their actual URLs identify a match.
  const matchesNavigationItem = (item) =>
    item.href ? F(item.href) : item.target !== 'page' && item.target === De;
  const W = navigationItems.find((ce) => F(ce.href) || ce.children?.some((ve) => F(ve.href)));
  const xe = navigationItems.find(
    (ce) => matchesNavigationItem(ce) || ce.children?.some(matchesNavigationItem),
  );
  const ke = W ?? xe ?? navigationItems[0];
  const ae = navigationItems.findIndex((ce) => ce.id === ke.id);
  const X = (ke.children ?? []).findIndex(matchesNavigationItem);
  const ie = De === ke.target ? ae + 1 : X + 1;
  const $ = navigationItems.find((ce) => ce.id === openRail && ce.children?.length);
  const de =
    route.page !== 'post' && route.page !== 'home' && route.page !== 'archive' ? route.page : null;
  const Y = selectedPost ? currentPosts.findIndex((ce) => ce.id === selectedPost.id) : -1;
  const postNav = useSerenityPostNavigation(
    selectedPost?.id,
    isHalo &&
      orderedComponents(
        themeConfig?.postContentOrder,
        ['copyright', 'related', 'neighbors', 'comments'],
        !1,
      ).includes('neighbors'),
  );
  const oe = isHalo
    ? postNav.previous
      ? normalizePost(postNav.previous)
      : null
    : Y > 0
      ? currentPosts[Y - 1]
      : null;
  const Ce = isHalo
    ? postNav.next
      ? normalizePost(postNav.next)
      : null
    : Y >= 0 && Y < currentPosts.length - 1
      ? currentPosts[Y + 1]
      : null;
  const Be = $y();
  const siteTitle = siteInfo?.title?.trim() || (isHalo ? '' : 'Nuonuo');
  const fe = themeConfig?.headerBrand;
  const G = fe?.title?.trim() || 'Wangxinyang';
  const _e = fe?.subtitle?.trim() || '保持好奇，持续记录';
  const ye = fe?.badge?.trim() || 'PRO · 心语';
  const Je = siteLogoUrl(siteInfo, darkMode);
  const Qe = {
    compact: 0.94,
    standard: 1,
    comfortable: 1.08,
    large: 1.16,
  }[themeConfig?.typographyScale || 'standard'];
  const ja = themeConfig?.motionLevel || 'standard';
  const Pt = (ce) => `url("${ce.replace(/["\\\r\n]/g, (ve) => `\\${ve}`)}")`;
  const Ie = themeAssetUrl(
    themeConfig?.wallpaperPc?.trim() || '/themes/theme-nuonuo/assets/default-wallpaper.webp',
  );
  const mt = themeAssetUrl(
    themeConfig?.wallpaperMobile?.trim() || '/themes/theme-nuonuo/assets/default-wallpaper.webp',
  );
  const kt = {
    '--user-type-scale': Qe,
    '--site-wallpaper-pc': Ie ? Pt(Ie) : 'none',
    '--site-wallpaper-mobile': mt ? Pt(mt) : 'none',
  };
  const backgroundViewKey = `${route.page}:${backgroundLocation.current.split('#')[0]}`;
  React.useEffect(() => {
    const ce = darkMode ? 'dark' : 'light';
    try {
      window.localStorage.setItem('serenity-lumen-color-mode', ce);
    } catch {}
    document.documentElement.dataset.serenityTheme = ce;
    document.documentElement.dataset.colorScheme = 'light';
    document.documentElement.style.colorScheme = 'light';
    document.documentElement.style.background = darkMode ? '#121212' : '#f5f7fb';
  }, [darkMode]);
  const toggleTheme = React.useCallback(() => {
    const ce = document;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !ce.startViewTransition) {
      setDarkMode((ve) => !ve);
      return;
    }
    ce.startViewTransition(() => setDarkMode((ve) => !ve));
  }, []);
  React.useEffect(() => {
    if (route.page !== 'moments') return;
    const ce = requestAnimationFrame(() => {
      const ve = momentsYearTrackRef.current;
      const Me = momentsActiveMonthRef.current;
      ve && Me && (ve.scrollTop = Me.offsetTop - (ve.clientHeight - Me.offsetHeight) / 2);
    });
    return () => cancelAnimationFrame(ce);
  }, [route.page]);
  useMemoryCarousel({
    active: route.page === 'collection',
    index: memorySlideIndex,
    itemCount: isHalo ? curios.filter((ce) => ce.type === 'PHOTO_CAROUSEL').length : Vy.length,
    setIndex: setMemorySlideIndex,
  });
  const changeRoute = React.useCallback(
    (ce) => {
      setPageDirection(navigationOrder(ce) >= navigationOrder(route) ? 1 : -1);
      setRoute(ce);
    },
    [route],
  );
  React.useLayoutEffect(() => {
    pageScrollRef.current?.scrollTo({
      top: 0,
      behavior: 'auto',
    });
  }, [route]);
  const loadPage = React.useCallback(
    async (ce, ve, Me = 'push') => {
      pageRequestRef.current?.abort();
      const st = new AbortController();
      pageRequestRef.current = st;
      try {
        const result = await fetchHaloPage(ce, st.signal);
        if (pageRequestRef.current !== st) return;
        const bootstrap = result.bootstrap;
        // Site text and settings are initialized together; reload when changing content language.
        if (bootstrap.site?.language && bootstrap.site.language !== contentLanguage()) {
          window.location.assign(result.url.href);
          return;
        }
        const nextPosts = bootstrap.route === 'post' ? null : mapPagePosts(bootstrap, currentPosts);
        const parsed = routeFromBootstrap(bootstrap, nextPosts ?? currentPosts, result.url);
        const target =
          ve.page === 'post' && bootstrap.primary
            ? {
                page: 'post',
                post: normalizePost(bootstrap.primary),
              }
            : (parsed ?? ve);
        const href = `${result.url.pathname}${result.url.search}${result.url.hash}`;
        if (target.page === 'post') {
          if (backgroundReady.current)
            articleOrigin.current = captureArticleOrigin(articleOrigin.current, {
              href: articleReturnUrlRef.current || backgroundLocation.current,
              route: route,
              title: document.title,
              container: pageScrollRef.current,
              focused: document.activeElement,
            });
          document.getElementById('halo-post-comment-source')?.remove();
          mountPageCommentSources(result.document);
          const post = articleFromBootstrap(bootstrap, normalizePost) ?? target.post;
          if (Me === 'push')
            window.history.pushState(
              historyStateFor({
                page: 'post',
                post,
              }),
              '',
              href,
            );
          if (Me === 'replace')
            window.history.replaceState(
              historyStateFor({
                page: 'post',
                post,
              }),
              '',
              href,
            );
          document.title = result.title || pageTitle(target, siteTitle);
          setSelectedPost(post);
        } else {
          applyPageBootstrap(bootstrap);
          setMenus(bootstrap.menus ?? []);
          setCurrentPosts(nextPosts ?? mapPagePosts(bootstrap, currentPosts));
          mountPageCommentSources(result.document);
          articleOrigin.current = null;
          backgroundReady.current = true;
          backgroundLocation.current = href;
          if (Me === 'push') window.history.pushState(historyStateFor(target), '', href);
          if (Me === 'replace') window.history.replaceState(historyStateFor(target), '', href);
          document.title = result.title || pageTitle(target, siteTitle);
          setSelectedPost(null);
          articleReturnUrlRef.current = null;
          changeRoute(target);
        }
        setOpenRail(null);
        setHoveredMenu(null);
      } catch (error) {
        if (error instanceof DOMException && error.name === 'AbortError') return;
        if (Me === 'none') window.location.reload();
        else window.location.assign(ce);
      } finally {
        if (pageRequestRef.current === st) pageRequestRef.current = null;
      }
    },
    [changeRoute, siteTitle, route],
  );
  const navigate = React.useCallback(
    (ce) => {
      const ve = pageHref(ce);
      const Me = `${window.location.pathname}${window.location.search}`;
      if (isHalo && ve && Me !== ve) {
        loadPage(ve, {
          page: ce,
        });
        return;
      }
      changeRoute({
        page: ce,
      });
    },
    [changeRoute, loadPage],
  );
  const openNavigationItem = React.useCallback(
    (ce) => {
      const ve = ce.href?.trim();
      if (!isHalo || !ve) {
        navigate(ce.target);
        return;
      }
      if (/^javascript:/i.test(ve) || ve.startsWith('#')) return;
      const Me = ce.openTarget || '_self';
      if (Me !== '_self') {
        window.open(ve, Me, Me === '_blank' ? 'noopener,noreferrer' : void 0);
        return;
      }
      const st = new URL(ve, window.location.origin);
      if (st.origin !== window.location.origin) {
        window.location.assign(st.href);
        return;
      }
      const $e = matchLocation(currentPosts, st) ?? {
        page: ce.target,
      };
      loadPage(`${st.pathname}${st.search}${st.hash}`, $e);
    },
    [loadPage, navigate],
  );
  const openPost = React.useCallback(
    (ce) => {
      selectedPost ||
        (articleReturnUrlRef.current = `${window.location.pathname}${window.location.search}${window.location.hash}`);
      if (isHalo && ce.permalink) {
        loadPage(ce.permalink, {
          page: 'post',
          post: ce,
        });
        return;
      }
      setSelectedPost(ce);
    },
    [loadPage, selectedPost],
  );
  const closePost = React.useCallback(() => {
    pageRequestRef.current?.abort();
    pageRequestRef.current = null;
    const origin = articleOrigin.current;
    if (origin) {
      articleOrigin.current = null;
      articleReturnUrlRef.current = null;
      window.history.replaceState(historyStateFor(origin.route), '', origin.href);
      document.title = origin.title;
      setSelectedPost(null);
      restoreArticleOrigin(origin);
      requestAnimationFrame(() => restoreArticleOrigin(origin));
      return;
    }
    const href = articleReturnUrlRef.current || pageHref('articles') || '/inkstream';
    if (isHalo) {
      loadPage(href, route, 'replace');
      return;
    }
    setSelectedPost(null);
    articleReturnUrlRef.current = null;
    window.history.replaceState(historyStateFor(route), '', href);
    document.title = pageTitle(route, siteTitle);
  }, [route, siteTitle, loadPage]);
  React.useEffect(() => {
    if (!isHalo) return;
    const ce = `${window.location.pathname}${window.location.search}${window.location.hash}`;
    window.history.replaceState(
      historyStateFor(n.current?.page === 'post' ? n.current : route),
      '',
      ce,
    );
    return () => pageRequestRef.current?.abort();
  }, []);
  React.useEffect(() => {
    isHalo && (document.title = pageTitle(route, siteTitle));
  }, [route, siteTitle]);
  React.useEffect(() => {
    if (!isHalo) return;
    const ce = (ve) => {
      const Me = ve.state;
      const href = window.location.pathname + window.location.search + window.location.hash;
      const origin = articleOrigin.current;
      if (origin && href === origin.href && Me?.page !== 'post') {
        pageRequestRef.current?.abort();
        pageRequestRef.current = null;
        articleOrigin.current = null;
        articleReturnUrlRef.current = null;
        setSelectedPost(null);
        document.title = origin.title;
        restoreArticleOrigin(origin);
        requestAnimationFrame(() => restoreArticleOrigin(origin));
        return;
      }
      if (
        !origin &&
        backgroundReady.current &&
        href === backgroundLocation.current &&
        Me?.page !== 'post'
      )
        return;
      let st = null;
      if (Me?.serenityLumen && Me.page === 'post' && Me.postId) {
        const $e = currentPosts.find((Na) => Na.id === Me.postId);
        $e &&
          (st = {
            page: 'post',
            post: $e,
          });
      } else
        Me?.serenityLumen &&
          Me.page !== 'post' &&
          (st = {
            page: Me.page,
          });
      st ??= matchLocation(currentPosts) ?? {
        page: 'home',
      };
      st.page !== 'post' && (setSelectedPost(null), (articleReturnUrlRef.current = null));
      loadPage(
        `${window.location.pathname}${window.location.search}${window.location.hash}`,
        st,
        'none',
      );
    };
    window.addEventListener('popstate', ce);
    return () => window.removeEventListener('popstate', ce);
  }, [loadPage]);
  React.useEffect(() => {
    if (!isHalo) return;
    const ce = (ve) => {
      if (
        ve.defaultPrevented ||
        ve.button !== 0 ||
        ve.metaKey ||
        ve.ctrlKey ||
        ve.shiftKey ||
        ve.altKey
      )
        return;
      const Me = ve.target;
      if (!(Me instanceof Element)) return;
      const st = Me.closest('a[href]');
      if (!st || st.target || st.hasAttribute('download')) return;
      const $e = new URL(st.href, window.location.href);
      if (
        $e.origin !== window.location.origin ||
        ($e.pathname === window.location.pathname &&
          $e.search === window.location.search &&
          $e.hash)
      )
        return;
      const Na = matchLocation(currentPosts, $e);
      Na && (ve.preventDefault(), loadPage(`${$e.pathname}${$e.search}${$e.hash}`, Na));
    };
    document.addEventListener('click', ce);
    return () => document.removeEventListener('click', ce);
  }, [loadPage]);
  const Or = React.useCallback(
    (ce) => {
      ce.preventDefault();
      const ve = guestbookDraft.trim();
      ve &&
        (setGuestbookMessages((Me) => [
          {
            id: Date.now(),
            author: guestbookNickname.trim() || '匿名',
            content: ve,
            date: '刚刚',
          },
          ...Me,
        ]),
        setGuestbookDraft(''));
    },
    [guestbookDraft, guestbookNickname],
  );
  const vn = React.useCallback((ce) => {
    railTimerRef.current && clearTimeout(railTimerRef.current);
    setOpenRail(ce);
  }, []);
  const Lr = React.useCallback(() => {
    railTimerRef.current && clearTimeout(railTimerRef.current);
    railTimerRef.current = setTimeout(() => setOpenRail(null), 120);
  }, []);
  React.useEffect(() => {
    const close = () => setOpenRail(null);
    const query = window.matchMedia('(max-width: 900px)');
    query.addEventListener('change', close);
    document.addEventListener('nuonuo:close-navigation', close);
    return () => {
      query.removeEventListener('change', close);
      document.removeEventListener('nuonuo:close-navigation', close);
    };
  }, []);
  React.useEffect(() => {
    if (!openRail || window.innerWidth > 900) return;
    const outside = (event) => {
      if (!event.target.closest?.('.rail, .mobile-rail-popover')) vn(null);
    };
    const escape = (event) => {
      if (event.key !== 'Escape') return;
      event.preventDefault();
      const trigger = Array.from(document.querySelectorAll('[data-navigation-id]')).find(
        (el) => el.dataset.navigationId === openRail,
      );
      vn(null);
      trigger?.focus({ preventScroll: true });
    };
    document.addEventListener('pointerdown', outside);
    document.addEventListener('keydown', escape);
    return () => {
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('keydown', escape);
    };
  }, [openRail, vn]);
  const runtime = {
    route: route,
    selectedPost: selectedPost,
    previousPost: oe,
    nextPost: Ce,
    currentPage: De,
    pageSequence: ie,
    secondaryPageId: de,
    navigate: navigate,
    openPost: openPost,
    closePost: closePost,
    isMemoryTrackPlaying: isMemoryTrackPlaying,
    setIsMemoryTrackPlaying: setIsMemoryTrackPlaying,
    memorySlideIndex: memorySlideIndex,
    setMemorySlideIndex: setMemorySlideIndex,
    seasonLetterTitle: Be,
    guestbookDraft: guestbookDraft,
    setGuestbookDraft: setGuestbookDraft,
    guestbookNickname: guestbookNickname,
    setGuestbookNickname: setGuestbookNickname,
    guestbookMessages: guestbookMessages,
    submitGuestbookNote: Or,
    momentsYearTrackRef: momentsYearTrackRef,
    momentsActiveMonthRef: momentsActiveMonthRef,
  };
  return (
    <SiteDarkMode.Provider value={darkMode}>
      <div
        className={`theme page-background-${darkMode ? 'dark' : 'light'} motion-${ja}`}
        style={kt}
      >
        <SerenityWallpaper
          config={
            (themeConfig?.wallpaperMedia?.realNode ?? themeConfig?.wallpaperMedia) || {
              pcUrl: themeConfig?.wallpaperPc,
              mobileUrl: themeConfig?.wallpaperMobile,
            }
          }
        />
        <div className={'frame'}>
          <SerenityWallpaper
            inner={true}
            config={
              (themeConfig?.wallpaperMedia?.realNode ?? themeConfig?.wallpaperMedia) || {
                pcUrl: themeConfig?.wallpaperPc,
                mobileUrl: themeConfig?.wallpaperMobile,
              }
            }
          />
          <span className={'corner tl'} />
          <span className={'corner tr'} />
          <span className={'corner bl'} />
          <span className={'corner br'} />
          <SiteHeader
            hideLoginButton={themeConfig?.headerBrand?.hideLoginButton === true}
            avatar={Je}
            auth={authInfo}
            dark={darkMode}
            siteTitle={G}
            siteSubtitle={_e}
            siteBadge={ye}
            onHome={() => navigate('home')}
            onToggleTheme={toggleTheme}
          />
          <aside className={'rail panel is-visible'} aria-label={'主导航'}>
            {navigationItems.map(
              ({
                id: id,
                label: label,
                icon: icon,
                iconClass: iconClass,
                target: target,
                href: href,
                openTarget: openTarget,
                children: children,
              }) => {
                const oa = !!children?.length;
                const Ea = $?.id === id;
                return (
                  <div
                    key={id}
                    className={'rail-item'}
                    onMouseEnter={() => window.innerWidth > 900 && oa && vn(id)}
                    onMouseLeave={
                      oa
                        ? () => {
                            if (window.innerWidth > 900) Lr();
                          }
                        : void 0
                    }
                  >
                    {Ea ? (
                      <div
                        className={'secondary-rail panel demo-secondary-popover'}
                        id={`nuonuo-subnav-${id}`}
                        aria-label={`${label}子导航`}
                        onMouseEnter={() => vn(id)}
                        onMouseLeave={Lr}
                      >
                        {children?.map((Wt) => {
                          const Ys = Wt.icon;
                          const $o = matchesNavigationItem(Wt);
                          const Ur = Wt.label;
                          const vl = Wt.description;
                          return (
                            <button
                              key={Wt.id}
                              className={$o ? 'active' : ''}
                              type={'button'}
                              onClick={() => {
                                vn(null);
                                openNavigationItem(Wt);
                              }}
                            >
                              <ThemeIcon spec={Wt.iconClass} fallback={Ys} size={15} />
                              <span>{Ur}</span>
                              {vl ? <small>{vl}</small> : null}
                            </button>
                          );
                        })}
                      </div>
                    ) : null}
                    <button
                      className={`rail-primary ${oa ? 'has-children' : ''} ${ke.id === id ? 'active' : ''}`}
                      data-navigation-id={id}
                      aria-expanded={oa ? Ea : undefined}
                      aria-controls={
                        oa && Ea
                          ? window.innerWidth <= 900
                            ? 'nuonuo-mobile-subnav'
                            : `nuonuo-subnav-${id}`
                          : undefined
                      }
                      onClick={() => {
                        if (window.innerWidth <= 900 && oa && !Ea) {
                          document.dispatchEvent(new Event('nuonuo:close-tools'));
                          vn(id);
                          return;
                        }
                        vn(null);
                        openNavigationItem({
                          id: id,
                          label: label,
                          icon: icon,
                          iconClass: iconClass,
                          target: target,
                          href: href,
                          openTarget: openTarget,
                          children: children,
                        });
                      }}
                      aria-label={label}
                    >
                      <ThemeIcon spec={iconClass} fallback={icon} size={18} />
                      <span>{label}</span>
                      {oa ? (
                        <ChevronUpIcon
                          className={`rail-child-indicator ${Ea ? 'is-open' : ''}`}
                          size={11}
                        />
                      ) : null}
                    </button>
                  </div>
                );
              },
            )}
          </aside>
          {$ ? (
            <section
              className="mobile-rail-popover panel"
              id="nuonuo-mobile-subnav"
              aria-label={`${$.label}子导航`}
            >
              <div className="mobile-rail-heading">
                <button
                  type="button"
                  onClick={() => {
                    vn(null);
                    openNavigationItem($);
                  }}
                >
                  {$.label}
                </button>
                <button type="button" aria-label="关闭子菜单" onClick={() => vn(null)}>
                  <svg
                    viewBox="0 0 24 24"
                    width="16"
                    height="16"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="m6 6 12 12M6 18 18 6" />
                  </svg>
                </button>
              </div>
              <div className="mobile-rail-links">
                {$.children.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    className={matchesNavigationItem(item) ? 'active' : ''}
                    onClick={() => {
                      vn(null);
                      openNavigationItem(item);
                    }}
                  >
                    <ThemeIcon spec={item.iconClass} fallback={item.icon} size={17} />
                    <span>{item.label}</span>
                  </button>
                ))}
              </div>
            </section>
          ) : null}
          <main className={'scroll'} ref={pageScrollRef} onClick={() => setHoveredMenu(null)}>
            <PageTransition
              className={'page-viewport'}
              direction={pageDirection}
              motionLevel={ja}
              sliceKey={backgroundViewKey}
              viewportRef={viewportRef}
            >
              <PageView key={backgroundViewKey} runtime={runtime} />
            </PageTransition>
            <SiteFooter />
          </main>
          {selectedPost ? <ArticleDialog runtime={runtime} /> : null}
        </div>
      </div>
    </SiteDarkMode.Provider>
  );
}
export default ThemeApp;
