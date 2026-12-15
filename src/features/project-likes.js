// SPDX-License-Identifier: GPL-3.0-only
const storageKey = 'nuonuo.liked.projects.v1';
const clean = (value) => (typeof value === 'string' ? value.trim() : '');
export function projectLikeKey(project) {
  return JSON.stringify([
    clean(project?.sourceUrl) || clean(project?.detailUrl),
    clean(project?.name),
  ]);
}
export function readProjectLikes() {
  try {
    const stored = JSON.parse(localStorage.getItem(storageKey) || '[]');
    return new Set(
      Array.isArray(stored) ? stored.filter((value) => typeof value === 'string') : [],
    );
  } catch {
    return new Set();
  }
}
export function createUseProjectLikes(React) {
  return function useProjectLikes() {
    const [liked, setLiked] = React.useState(readProjectLikes);
    const latest = React.useRef(liked);
    React.useEffect(() => {
      const sync = (event) => {
        if (event.key !== storageKey && event.key !== null) return;
        const value = readProjectLikes();
        latest.current = value;
        setLiked(value);
      };
      window.addEventListener('storage', sync);
      return () => window.removeEventListener('storage', sync);
    }, []);
    const toggle = React.useCallback((project, event) => {
      event?.stopPropagation();
      const key = projectLikeKey(project),
        next = new Set(latest.current);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      latest.current = next;
      setLiked(next);
      try {
        localStorage.setItem(storageKey, JSON.stringify([...next]));
      } catch {}
    }, []);
    return [liked, toggle];
  };
}
