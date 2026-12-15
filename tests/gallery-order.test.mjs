import test from 'node:test';
import assert from 'node:assert/strict';
import { groupedPhotoSlices, loadGroupedPhotoPage } from '../src/features/gallery-groups.js';
test('global pages follow directory order even across group boundaries', () => {
  const groups = [
    { id: 'first', count: 14 },
    { id: 'empty', count: 0 },
    { id: 'second', count: 15 },
  ];
  assert.deepEqual(
    groupedPhotoSlices(groups, 2).map((s) => [s.group.id, s.offset, s.take]),
    [
      ['first', 12, 2],
      ['second', 0, 10],
    ],
  );
  assert.deepEqual(
    groupedPhotoSlices(groups, 3).map((s) => [s.group.id, s.offset, s.take]),
    [['second', 10, 5]],
  );
});
test('only bounded group pages are fetched and sliced without gaps', async () => {
  globalThis.window = { location: { origin: 'https://example.test' } };
  const calls = [];
  const previous = globalThis.fetch;
  globalThis.fetch = async (url) => {
    assert.equal(url.searchParams.has('sort'), false);
    calls.push(url);
    const page = Number(url.searchParams.get('page'));
    return {
      ok: true,
      json: async () => ({
        items: Array.from({ length: 12 }, (_, i) => ({
          id: (page - 1) * 12 + i,
          group: url.searchParams.get('group'),
        })),
      }),
    };
  };
  try {
    const result = await loadGroupedPhotoPage(
      [
        { id: 'first', count: 14 },
        { id: 'second', count: 15 },
      ],
      3,
      29,
    );
    assert.deepEqual(
      result.items.map((i) => i.id),
      [10, 11, 12, 13, 14],
    );
    assert.equal(calls.length, 2);
    assert.ok(calls.every((u) => u.searchParams.get('size') === '12'));
  } finally {
    globalThis.fetch = previous;
  }
});
