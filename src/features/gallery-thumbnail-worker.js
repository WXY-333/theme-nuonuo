// SPDX-License-Identifier: GPL-3.0-only
const queue = [];
const active = new Map();
async function pump() {
  if (active.size >= 2 || !queue.length) return;
  const job = queue.shift();
  job.controller = new AbortController();
  active.set(job.id, job);
  pump();
  let bitmap;
  try {
    const response = await fetch(job.url, {
      credentials: 'same-origin',
      referrerPolicy: 'no-referrer',
      signal: job.controller.signal,
    });
    if (!response.ok) throw new Error('Image unavailable');
    const source = await response.blob();
    bitmap = await createImageBitmap(source, {
      resizeWidth: 960,
      resizeQuality: 'medium',
    });
    if (job.controller.signal.aborted) return;
    const canvas = new OffscreenCanvas(bitmap.width, bitmap.height);
    canvas.getContext('2d').drawImage(bitmap, 0, 0);
    const blob = await canvas.convertToBlob({
      type: 'image/webp',
      quality: 0.82,
    });
    canvas.width = canvas.height = 1;
    if (!job.controller.signal.aborted)
      self.postMessage({
        id: job.id,
        blob,
      });
  } catch {
    if (!job.controller.signal.aborted)
      self.postMessage({
        id: job.id,
        error: true,
      });
  } finally {
    bitmap?.close();
    active.delete(job.id);
    pump();
  }
}
self.onmessage = ({ data }) => {
  if (data.cancel) {
    const index = queue.findIndex((job) => job.id === data.id);
    if (index >= 0) queue.splice(index, 1);
    active.get(data.id)?.controller.abort();
  } else {
    queue.push({
      id: data.id,
      url: data.url,
    });
    pump();
  }
};
