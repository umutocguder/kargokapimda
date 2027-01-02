/**
 * Created by 11Hopem
 * The same test lives in every 11 product: edit it in 11hopem-software/design/brand.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';

const EMOJI = /(?![©®™])\p{Extended_Pictographic}/u;
const pages = execFileSync('git', ['ls-files', '-co', '--exclude-standard', '*.html'], { encoding: 'utf8' }).split('\n')
  .filter((page) => page && existsSync(page) && readFileSync(page, 'utf8').includes('brand.css'));

test('at least one page wears the shared look', () => assert.ok(pages.length > 0));

for (const page of pages) {
  const html = readFileSync(page, 'utf8');
  const root = page.match(/^(public|web)\//)?.[1] ?? '.';
  const local = [...html.matchAll(/<(?:link|script|img|source|video)\b[^>]*?\b(?:href|src|poster)="(?!https?:|data:|\/\/|\{)([^"#?]+)/g)].map(([, src]) => src);
  const find = (src) => (src.startsWith('/') ? join(root, src) : join(dirname(page), src));

  test(`${page} loads only files that exist`, () => {
    for (const src of local) assert.ok(existsSync(find(src)), src);
  });
  test(`${page} has one headline and a title search engines show in full`, () => {
    assert.equal(html.match(/<h1[\s>]/g)?.length, 1);
    assert.ok([...html.match(/<title>([^<]+)/)[1]].length <= 60);
  });
  test(`${page} draws its icons instead of typing emoji`, () => {
    const parts = [page, ...local.filter((src) => /\.(js|css)$/.test(src)).map(find)];
    for (const part of parts) assert.ok(!EMOJI.test(readFileSync(part, 'utf8')), `${part}: ${readFileSync(part, 'utf8').match(EMOJI)?.[0]}`);
  });
}
