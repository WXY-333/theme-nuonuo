// SPDX-License-Identifier: GPL-3.0-only
import { createLoadingImage } from './image-loading.js';
let worker = null,
  unavailable = false,
  sequence = 0;
const pending = new Map(),
  cache = new Map();
const CACHE_LIMIT = 24;
function trimCache() {
  for (const [key, value] of cache) {
    if (cache.size <= CACHE_LIMIT) break;
    if (value.users === 0) {
      URL.revokeObjectURL(value.url);
      cache.delete(key);
    }
  }
}
function getWorker() {
  if (unavailable) return null;
  if (worker) return worker;
  try {
    worker = new Worker(new URL('./gallery-thumbnail-worker.js?v=bb12d96a', import.meta.url), {
      type: 'module',
    });
    worker.onmessage = ({ data }) => {
      const entry = pending.get(data.id);
      if (!entry) return;
      pending.delete(data.id);
      if (data.error || !data.blob) {
        entry.listeners.forEach((callback) => callback(null));
        return;
      }
      const value = {
        url: URL.createObjectURL(data.blob),
        users: entry.listeners.size,
      };
      cache.set(entry.source, value);
      entry.value = value;
      entry.listeners.forEach((callback) => callback(value.url));
      trimCache();
    };
    worker.onerror = () => {
      unavailable = true;
      worker?.terminate();
      worker = null;
      for (const entry of pending.values()) entry.listeners.forEach((callback) => callback(null));
      pending.clear();
    };
  } catch {
    unavailable = true;
    return null;
  }
  return worker;
}
export function requestGalleryThumbnail(source, callback) {
  const cached = cache.get(source);
  if (cached) {
    cache.delete(source);
    cache.set(source, cached);
    cached.users++;
    callback(cached.url);
    return () => {
      cached.users--;
      trimCache();
    };
  }
  const service = getWorker();
  if (!service) {
    callback(null);
    return () => {};
  }
  let entry = [...pending.values()].find((value) => value.source === source);
  if (!entry) {
    const id = ++sequence;
    entry = {
      source,
      id,
      listeners: new Set(),
    };
    pending.set(id, entry);
    service.postMessage({
      id,
      url: new URL(source, window.location.href).href,
    });
  }
  entry.listeners.add(callback);
  return () => {
    if (!entry.listeners.delete(callback)) return;
    if (entry.value) {
      entry.value.users--;
      trimCache();
    } else if (!entry.listeners.size) {
      pending.delete(entry.id);
      worker?.postMessage({
        id: entry.id,
        cancel: true,
      });
    }
  };
}
export function createGalleryThumbnail(React, jsx) {
  return createLoadingImage(React, jsx, {
    resolve: requestGalleryThumbnail,
  });
}
