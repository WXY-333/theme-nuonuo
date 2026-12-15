// SPDX-License-Identifier: GPL-3.0-only
import { momentMedia, momentText } from '../features/moment-content.js';
import { photoGroupsFor } from '../features/post-data.js';
export function normalizeCollections(bootstrap = {}) {
  const categories = bootstrap?.categories ?? [];
  const tags = bootstrap?.tags ?? [];
  const equipmentGroups = (bootstrap?.equipmentGroups ?? []).map((n, r) => {
    const u = n.metadata?.name || `equipment-group-${r}`;
    const c = n.spec?.displayName?.trim() || '未分组';
    const d = (n.equipments ?? []).map((f, x) => ({
      id: f.metadata?.name || `${u}-${x}`,
      name: f.spec?.displayName?.trim() || '未命名装备',
      specification: f.spec?.specification?.trim() || '',
      cover: f.spec?.cover?.trim() || '',
      description: f.spec?.description?.trim() || '',
      url: f.spec?.url?.trim() || '',
      groupId: u,
      groupName: c,
      createdAt: f.metadata?.creationTimestamp,
    }));
    return {
      id: u,
      name: c,
      count: Number(n.status?.equipmentCount ?? d.length),
      equipments: d,
    };
  });
  const photoGroups = photoGroupsFor(bootstrap?.photoPage).map((n, r) => {
    const u = n.metadata?.name || `gallery-group-${r}`;
    const c = n.spec?.displayName?.trim() || '未分组';
    const d = (n.photos ?? []).flatMap((f, x) => {
      const g = f.spec?.url?.trim();
      return g
        ? [
            {
              id: f.metadata?.name || `${u}-${x}`,
              url: g,
              title: f.spec?.displayName?.trim() || c,
              groupId: u,
              groupName: c,
              createdAt: f.metadata?.creationTimestamp,
            },
          ]
        : [];
    });
    return {
      id: u,
      name: c,
      photos: d,
    };
  });
  const photos = photoGroups.flatMap((n) => n.photos);
  const momentTotal = Number(bootstrap?.moments?.total ?? bootstrap?.moments?.items?.length ?? 0);
  const moments = (bootstrap?.moments?.items ?? []).flatMap((n) => {
    const r = n.spec?.releaseTime;
    const u = momentText(n.spec?.content ?? {});
    if (!r) return [];
    const c = momentMedia(n.spec?.content ?? {});
    if (!u && !c.length) return [];
    return [
      {
        id: n.metadata?.name || `${r}-${u}`,
        content: u,
        releaseTime: r,
        tags: (n.spec?.tags ?? []).filter(Boolean),
        media: c,
        author: n.owner?.displayName || n.owner?.name || '',
        avatar: n.owner?.avatar,
        commentCount: Number(n.stats?.approvedComment ?? 0),
      },
    ];
  });
  const curios = (bootstrap?.curios ?? []).flatMap((n, r) => {
    const u = n.spec;
    return !u || u.published === !1
      ? []
      : [
          {
            id: n.metadata?.name || `curio-${r}`,
            type:
              (u.type?.trim().toUpperCase() === 'MUSIC_MEMORY'
                ? 'HERO'
                : u.type?.trim().toUpperCase()) || 'MEMORY',
            title: u.title?.trim() || '未命名藏品',
            summary: u.summary?.trim() || '',
            content: u.content?.trim() || '',
            occurredAt: u.occurredAt?.trim() || '',
            dateLabel: u.dateLabel?.trim() || '',
            location: u.location?.trim() || '',
            season: u.season?.trim() || '',
            tags: (u.tags ?? []).filter(Boolean),
            cover: u.cover?.trim() || '',
            sourceLabel: u.sourceLabel?.trim() || '',
            sourceUrl: u.sourceUrl?.trim() || '',
            photographer: u.photographer?.trim() || '',
            recipient: u.recipient?.trim() || '',
            signature: u.signature?.trim() || '',
            accent: u.accent?.trim() || '',
            musicProvider: u.musicProvider?.trim() || '',
            musicSourceUrl: u.musicSourceUrl?.trim() || '',
            musicId: u.musicId?.trim() || '',
            musicTitle: u.musicTitle?.trim() || '',
            musicArtist: u.musicArtist?.trim() || '',
            musicAlbum: u.musicAlbum?.trim() || '',
            musicLyric: u.musicLyric?.trim() || '',
            musicCover: u.musicCover?.trim() || '',
            audioUrl: u.audioUrl?.trim() || '',
            wordCount: Number(u.wordCount ?? 0),
            priority: Number(u.priority ?? 0),
            featured: !!u.featured,
            published: !0,
            createdAt: u.createdAt || n.metadata?.creationTimestamp,
            updatedAt: u.updatedAt,
          },
        ];
  });
  const curioExhibit = bootstrap?.curioExhibit?.spec
    ? {
        title: bootstrap.curioExhibit.spec.title?.trim() || '收藏',
        description: bootstrap.curioExhibit.spec.description?.trim() || '',
        hero: bootstrap.curioExhibit.spec.hero?.trim() || '',
        music: bootstrap.curioExhibit.spec.music?.trim() || '',
        carousel: (bootstrap.curioExhibit.spec.carousel ?? []).filter(Boolean),
        quote: bootstrap.curioExhibit.spec.quote?.trim() || '',
        letter: bootstrap.curioExhibit.spec.letter?.trim() || '',
        fragment: bootstrap.curioExhibit.spec.fragment?.trim() || '',
        photo: bootstrap.curioExhibit.spec.photo?.trim() || '',
        essay: bootstrap.curioExhibit.spec.essay?.trim() || '',
        footerText: bootstrap.curioExhibit.spec.footerText?.trim() || '',
        updatedAt: bootstrap.curioExhibit.spec.updatedAt,
      }
    : void 0;
  return {
    categories,
    tags,
    equipmentGroups,
    photoGroups,
    photos,
    momentTotal,
    moments,
    curios,
    curioExhibit,
  };
}
