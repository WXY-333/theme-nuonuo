// SPDX-License-Identifier: GPL-3.0-only
const storageKey = 'halo.upvoted.posts';
const pending = new Set();
const eventName = 'serenity:post-upvote';
const latestCounts = new Map();
const reads = new Map();
export function fetchPostUpvotes(name) {
  name = String(name);
  if (reads.has(name)) return reads.get(name);
  const task = fetch(
    `/apis/api.content.halo.run/v1alpha1/posts/${encodeURIComponent(name)}?_stats=${Date.now()}`,
    {
      credentials: 'same-origin',
      cache: 'no-store',
      headers: {
        Accept: 'application/json',
      },
    },
  )
    .then(async (response) => {
      if (!response.ok) throw new Error('Post statistics unavailable');
      const post = await response.json();
      const count = Number(post.stats?.upvote);
      if (!Number.isInteger(count) || count < 0) throw new Error('Invalid post statistics');
      const value = Math.max(count, latestCounts.get(name) || 0);
      latestCounts.set(name, value);
      return value;
    })
    .finally(() => reads.delete(name));
  reads.set(name, task);
  return task;
}
export function readPostVotes() {
  try {
    const value = JSON.parse(localStorage.getItem(storageKey) || '[]');
    return new Set(Array.isArray(value) ? value.map(String) : []);
  } catch {
    return new Set();
  }
}
export async function upvotePost(name) {
  name = String(name);
  if (readPostVotes().has(name) || pending.has(name)) return false;
  pending.add(name);
  try {
    const response = await fetch('/apis/api.halo.run/v1alpha1/trackers/upvote', {
      method: 'POST',
      credentials: 'same-origin',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name,
        plural: 'posts',
        group: 'content.halo.run',
      }),
    });
    if (!response.ok) throw new Error('点赞失败，请稍后重试');
    const votes = readPostVotes();
    votes.add(name);
    try {
      localStorage.setItem(storageKey, JSON.stringify([...votes]));
    } catch {}
    const count = (latestCounts.get(name) || 0) + 1;
    latestCounts.set(name, count);
    window.dispatchEvent(
      new CustomEvent(eventName, {
        detail: {
          name,
          count,
        },
      }),
    );
    return true;
  } finally {
    pending.delete(name);
  }
}
export function createUsePostVote(React) {
  return function usePostVote(name, serverCount = 0) {
    name = String(name);
    const [liked, setLiked] = React.useState(() => readPostVotes().has(name));
    const [count, setCount] = React.useState(() =>
      Math.max(Number(serverCount) || 0, latestCounts.get(name) || 0),
    );
    const [busy, setBusy] = React.useState(false);
    const [error, setError] = React.useState('');
    React.useEffect(() => {
      let disposed = false,
        timer = 0;
      const initial = Math.max(Number(serverCount) || 0, latestCounts.get(name) || 0);
      latestCounts.set(name, initial);
      setLiked(readPostVotes().has(name));
      setCount(initial);
      setError('');
      const sync = () => {
        if (document.hidden || disposed) return;
        fetchPostUpvotes(name)
          .then((value) => {
            if (!disposed) setCount((previous) => Math.max(previous, value));
          })
          .catch(() => {});
      };
      const updated = (event) => {
        if (event.detail.name === name) {
          setLiked(true);
          setCount((value) => Math.max(value + 1, event.detail.count));
          // Halo's aggregated statistics can lag behind the accepted vote.
          clearTimeout(timer);
          timer = setTimeout(sync, 1500);
        }
      };
      window.addEventListener(eventName, updated);
      window.addEventListener('focus', sync);
      document.addEventListener('visibilitychange', sync);
      sync();
      return () => {
        disposed = true;
        clearTimeout(timer);
        window.removeEventListener(eventName, updated);
        window.removeEventListener('focus', sync);
        document.removeEventListener('visibilitychange', sync);
      };
    }, [name, serverCount]);
    const like = async (event) => {
      event?.stopPropagation();
      if (liked || busy) return;
      setBusy(true);
      setError('');
      try {
        await upvotePost(name);
      } catch (failure) {
        setError(failure.message);
      } finally {
        setBusy(false);
      }
    };
    return [liked, count, like, busy, error];
  };
}
