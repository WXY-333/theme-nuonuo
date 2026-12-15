// SPDX-License-Identifier: GPL-3.0-only
// Adapter for Tim0x0 Steam Information 1.0.0 (api.steam.timxs.com).
const API = '/apis/api.steam.timxs.com/v1alpha1';
const object = (value) =>
  value && typeof value === 'object' && !Array.isArray(value) ? value : {};
const list = (value) => (Array.isArray(value) ? value : []);
const number = (value, fallback = 0) =>
  value != null && Number.isFinite(Number(value)) ? Number(value) : fallback;
const text = (value, fallback = '') => (typeof value === 'string' && value ? value : fallback);
const states = ['离线', '在线', '忙碌', '离开', '打盹', '想交易', '想游戏'];
const setupHint =
  'Steam 游戏库尚未就绪，请站长在 Steam 信息展示插件中检查 Steam ID 和 API Key，保存设置并同步数据。';
const privacyHint = '若仍无数据，请确认 Steam 个人资料和游戏详情已设为公开。';
async function request(path, signal) {
  let response;
  try {
    response = await fetch(API + path, {
      headers: {
        Accept: 'application/json',
      },
      credentials: 'same-origin',
      signal,
    });
  } catch (error) {
    if (signal?.aborted) throw error;
    throw new Error('暂时无法连接 Steam 游戏库，请稍后重试；站长可检查插件配置和网络连接。');
  }
  const data = await response.json().catch(() => null);
  if (!response.ok) {
    if (response.status === 404 && path === '/profile') {
      throw new Error(
        'Steam 游戏库尚未就绪，请站长确认已安装并启用 Steam 信息展示插件，检查 Steam ID 和 API Key 后同步数据。',
      );
    }
    if (response.status === 401 || response.status === 403) {
      throw new Error(
        'Steam 游戏库暂时无法访问，请站长检查插件公开访问权限、API Key 和 Steam 隐私设置。',
      );
    }
    throw new Error(`${setupHint}${privacyHint}`);
  }
  if (data == null) throw new Error(setupHint);
  return data;
}
async function games(signal) {
  const items = [];
  let total = 0;
  for (let page = 1; ; page++) {
    const result = object(
      await request(`/games?page=${page}&size=100&sortBy=playtime_forever`, signal),
    );
    const batch = list(result.items);
    items.push(...batch);
    total = number(result.total, items.length);
    if (!batch.length || items.length >= total)
      return {
        items,
        total,
      };
  }
}
export function normalizeSteam(profile, library, stats, badges, achievement) {
  profile = object(profile);
  const player = object(profile.summary);
  if (!text(player.steamId)) throw new Error(`${setupHint}${privacyHint}`);
  stats = object(stats);
  const badge = badges == null ? null : object(badges);
  const entries = list(library.items)
    .map((raw) => {
      const game = object(raw),
        appId = number(game.appId);
      return {
        appId,
        name: text(game.name, `App ${appId}`),
        minutes: number(game.playtimeForever),
        lastPlayed: number(game.rtimeLastPlayed),
        cover: `https://cdn.cloudflare.steamstatic.com/steam/apps/${appId}/library_600x900.jpg`,
        coverFallback: text(game.realHeaderImage, text(game.headerImageUrl)),
        storeUrl: `https://store.steampowered.com/app/${appId}`,
      };
    })
    .filter((game) => game.appId > 0)
    .sort((a, b) => b.minutes - a.minutes || b.lastPlayed - a.lastPlayed);
  const progress = object(achievement),
    total = number(progress.totalAchievements);
  const level = number(profile.steamLevel, number(badge?.playerLevel));
  return {
    player: {
      steamId: player.steamId,
      name: text(player.personaName, 'Steam \u73a9\u5bb6'),
      profileUrl: text(player.profileUrl, `https://steamcommunity.com/profiles/${player.steamId}`),
      avatar: text(player.avatarFull, text(player.avatarMedium, text(player.avatar))),
      state: number(player.personaState),
      stateLabel: text(
        profile.statusText,
        states[number(player.personaState)] || '\u72b6\u6001\u672a\u77e5',
      ),
      lastLogoff: number(player.lastLogoff),
    },
    level,
    nextLevel: level + 1,
    xp: badge ? number(badge.playerXp) : null,
    xpNeeded: badge ? number(badge.xpNeededToLevelUp) : null,
    levelProgress: badge ? Math.max(0, Math.min(100, number(badge.levelProgressPercent))) : 0,
    badgeCount: badge ? number(badge.totalBadges, list(badge.badges).length) : null,
    gameCount: number(stats.totalGames, number(library.total, entries.length)),
    totalMinutes: number(
      stats.totalPlaytimeMinutes,
      entries.reduce((sum, game) => sum + game.minutes, 0),
    ),
    friendCount: null,
    windowsMinutes: null,
    games: entries,
    achievement:
      total > 0
        ? {
            gameName: text(progress.gameName, 'Steam \u6210\u5c31'),
            total,
            achieved: number(progress.achievedCount),
            percentage: number(
              progress.percentage,
              Math.round((number(progress.achievedCount) / total) * 100),
            ),
            items: [],
          }
        : null,
  };
}
export async function fetchSteamProfile(signal, options = {}) {
  // Check configuration first so parallel requests cannot mask the setup hint.
  const profile = await request('/profile', signal);
  normalizeSteam(profile, {
    items: [],
  });
  const optional = async (path) => {
    try {
      return await request(path, signal);
    } catch (error) {
      if (signal?.aborted) throw error;
      return null;
    }
  };
  const [library, stats, badges, recent] = await Promise.all([
    games(signal),
    options.stats === false ? null : optional('/stats'),
    options.badges === false ? null : optional('/badges'),
    options.achievements === false ? null : optional('/recent?limit=1'),
  ]);
  const appId = number(object(profile.summary).gameId, number(object(list(recent)[0]).appId));
  const achievement =
    options.achievements === false || appId <= 0 ? null : await optional(`/achievements/${appId}`);
  return normalizeSteam(profile, library, stats, badges, achievement);
}
