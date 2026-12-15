// SPDX-License-Identifier: GPL-3.0-only
// This endpoint returns group metadata and counts, never the full photo collection.
export function normalizePhotoDirectory(data) {
  return (Array.isArray(data) ? data : data?.items || []).flatMap((group) => {
    const id = group.metadata?.name;
    if (!id) return [];
    return [
      {
        id,
        name: group.spec?.displayName?.trim() || '未分组',
        count: Math.max(0, Number(group.status?.photoCount) || 0),
      },
    ];
  });
}
export function galleryGroupUrl(group) {
  const url = new URL(window.location.href);
  url.searchParams.delete('page');
  if (group === 'all') url.searchParams.delete('photoGroup');
  else url.searchParams.set('photoGroup', group);
  return url.pathname + url.search + url.hash;
}
export function createUsePhotoDirectory(React) {
  return function usePhotoDirectory(enabled) {
    const [directory, setDirectory] = React.useState(null);
    React.useEffect(() => {
      if (!enabled) return;
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 8000);
      fetch('/apis/api.photo.halo.run/v1alpha1/photogroups', { signal: controller.signal })
        .then((response) => {
          if (!response.ok) throw new Error('Photo groups unavailable');
          return response.json();
        })
        .then((data) => {
          if (!controller.signal.aborted) setDirectory(normalizePhotoDirectory(data));
        })
        .catch(() => {})
        .finally(() => clearTimeout(timeout));
      return () => {
        controller.abort();
        clearTimeout(timeout);
      };
    }, [enabled]);
    return directory;
  };
}

// Locate only the group slices intersecting this global page.
export function groupedPhotoSlices(directory, page, size = 12) {
  let offset = (Math.max(1, page) - 1) * size;
  let remaining = size;
  const slices = [];
  for (const group of directory) {
    if (offset >= group.count) {
      offset -= group.count;
      continue;
    }
    const take = Math.min(remaining, group.count - offset);
    if (take > 0) slices.push({ group, offset, take });
    remaining -= take;
    offset = 0;
    if (!remaining) break;
  }
  return slices;
}
export async function loadGroupedPhotoPage(directory, page, total, signal) {
  const groups = [...directory];
  const known = groups.reduce((sum, g) => sum + g.count, 0);
  if (total > known) groups.push({ id: '', name: '未分组', count: total - known });
  const count = groups.reduce((sum, g) => sum + g.count, 0);
  const current = Math.min(Math.max(1, page), Math.max(1, Math.ceil(count / 12)));
  const items = [];
  for (const { group, offset, take } of groupedPhotoSlices(groups, current)) {
    const first = Math.floor(offset / 12) + 1;
    const last = Math.floor((offset + take - 1) / 12) + 1;
    const batch = [];
    for (let at = first; at <= last; at++) {
      const url = new URL('/apis/api.photo.halo.run/v1alpha1/photos', window.location.origin);
      url.searchParams.set('page', String(at));
      url.searchParams.set('size', '12');
      if (group.id) url.searchParams.set('group', group.id);
      else url.searchParams.set('ungrouped', 'true');
      const response = await fetch(url, { signal });
      if (!response.ok) throw new Error('Photo page unavailable');
      const data = await response.json();
      batch.push(...(data.items || []));
    }
    items.push(...batch.slice(offset % 12, (offset % 12) + take));
  }
  return { page: current, size: 12, total: count, items };
}
export function createUseGroupedPhotos(React) {
  return function useGroupedPhotos(directory, listing, enabled) {
    const [state, setState] = React.useState({});
    const page = listing?.page || 1;
    React.useEffect(() => {
      if (!enabled || !directory) return;
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 15000);
      setState({});
      loadGroupedPhotoPage(directory, page, Number(listing?.total) || 0, controller.signal)
        .then((data) => {
          if (!controller.signal.aborted) setState({ data });
        })
        .catch(() => {
          if (!controller.signal.aborted) setState({ error: true });
        })
        .finally(() => clearTimeout(timeout));
      return () => {
        controller.abort();
        clearTimeout(timeout);
      };
    }, [directory, page, listing, enabled]);
    return state;
  };
}
