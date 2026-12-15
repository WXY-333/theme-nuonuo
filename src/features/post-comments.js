// SPDX-License-Identifier: GPL-3.0-only
import { mountSubjectComments } from './comment-runtime.js';
export {
  rememberCommentAssets,
  mountMomentComments,
  mountGuestbookComments,
} from './comment-runtime.js';
export function mountPostComments(host, post) {
  const source = document.getElementById('halo-post-comment-source');
  if (!host || !source) return;
  if (source.dataset.subjectName && source.dataset.subjectName !== post.id) return;
  return mountSubjectComments(
    host,
    {
      group: 'content.halo.run',
      kind: 'Post',
      name: post.id,
    },
    source,
  );
}
