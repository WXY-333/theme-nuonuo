// SPDX-License-Identifier: GPL-3.0-only
const queue = [];
let current = null;
async function pump() {
  if (current || !queue.length) return;
  const job = queue.shift();
  job.controller = new AbortController();
  current = job;
  let bitmap;
  try {
    const response = await fetch(job.url, {
      credentials: 'same-origin',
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
    current = null;
    pump();
  }
}
self.onmessage = ({ data }) => {
  if (data.cancel) {
    const index = queue.findIndex((job) => job.id === data.id);
    if (index >= 0) queue.splice(index, 1);
    if (current?.id === data.id) current.controller.abort();
  } else {
    queue.push({
      id: data.id,
      url: data.url,
    });
    pump();
  }
};
