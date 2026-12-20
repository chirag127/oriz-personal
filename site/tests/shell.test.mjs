// Build-output check: the hub uses the kit shell (header, sidebar, cards, footer) and links the Me site at
// chirag127.com. Run after `pnpm build`.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

const html = readFileSync(new URL('../out/index.html', import.meta.url), 'utf8');
const header = html.match(/<header[\s\S]*?<\/header>/)?.[0] ?? '';
const footer = html.match(/<footer[\s\S]*?<\/footer>/)?.[0] ?? '';

test('header uses ghost nav items, no pills, nothing sticky', () => {
  assert.ok(header.length > 0, 'header found');
  assert.doesNotMatch(header, /rounded-full/);
  assert.doesNotMatch(html, /\bsticky\b/);
  assert.match(header, /rounded-\[0\.5rem\]/);
});

test('page uses the kit sidebar and link cards', () => {
  assert.match(html, /<nav aria-label="Sidebar"/);
  assert.match(html, /data-oriz-frame-content/);
  assert.match(html, /group\/card/);
  assert.match(html, /data-oriz-card-description/);
});

test('footer says AGPL-3.0-or-later and has the Cookies link, no MIT', () => {
  assert.match(footer, /AGPL-3\.0-or-later/);
  assert.match(footer, />Cookies</);
  assert.doesNotMatch(html, /\bMIT\b/);
});

test('Me links point straight to chirag127.com, never /me/', () => {
  assert.doesNotMatch(html, /href="\/me\//);
  assert.match(html, /href="https:\/\/chirag127\.com\/"/);
});
