import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { Window } from 'happy-dom';

const window = new Window();
const source = fs.readFileSync(new URL('../src/app/ThemeApp.jsx', import.meta.url), 'utf8');
const start = source.indexOf('function Vj(');
const prepare = new Function(
  'DOMParser',
  source.slice(start, source.indexOf('\nfunction kd(', start)) + '\nreturn Vj;',
)(window.DOMParser);
const parse = (markup) => new window.DOMParser().parseFromString(prepare(markup), 'text/html');

test('Halo percentage columns retain their editor widths in a single scroll region', () => {
  const fixture = fs.readFileSync(new URL('./fixtures/article-table.html', import.meta.url), 'utf8');
  const doc = parse(fixture);
  const table = doc.querySelector('table');
  assert.equal(table.style.minWidth, '988px');
  assert.equal(table.style.tableLayout, 'auto');
  assert.equal(doc.querySelectorAll('.article-table-scroll').length, 1);
  assert.ok(table.parentElement.classList.contains('halo-table-wrapper'));
  assert.equal(doc.querySelectorAll('table .article-inline-emphasis').length, 0);
  assert.equal(parse(doc.body.innerHTML).querySelectorAll('.article-table-scroll').length, 1);
});

test('ordinary tables without editor metadata receive independent scroll regions', () => {
  const doc = parse('<p><strong>Text</strong></p><table><tr><th>A</th><td>B</td></tr></table><table><tr><td>C</td></tr></table>');
  assert.equal(doc.querySelectorAll('.article-table-scroll').length, 2);
  for (const table of doc.querySelectorAll('table')) {
    assert.equal(table.style.minWidth, '640px');
    assert.equal(table.parentElement.tabIndex, 0);
  }
  assert.ok(doc.querySelector('p strong').classList.contains('article-inline-emphasis'));
});

test('merged cells and explicit publisher widths remain intact', () => {
  const doc = parse('<table style="width: 1500px; min-width: 100%; table-layout: fixed"><tr><th colspan="2" colwidth="300,400">Group</th><th rowspan="2" colwidth="200">Count</th></tr><tr><td>A</td><td>B</td></tr></table>');
  const table = doc.querySelector('table');
  assert.equal(table.style.minWidth, '1500px');
  assert.equal(table.querySelector('th').colSpan, 2);
  assert.equal(table.querySelectorAll('th')[1].rowSpan, 2);
});
