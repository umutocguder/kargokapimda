/**
 * Created by 11Hopem
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { detectLanguage, TEXTS } from '../src/i18n.js';

const read = (file) => readFileSync(new URL(`../${file}`, import.meta.url), 'utf8');

test('a saved choice wins over everything else', () => {
  assert.equal(detectLanguage({ savedLang: 'tr', navLang: 'en-US', timezone: 'America/New_York' }), 'tr');
  assert.equal(detectLanguage({ savedLang: 'en', navLang: 'tr-TR', timezone: 'Europe/Istanbul' }), 'en');
});

test('then the address, the time zone and the browser decide', () => {
  assert.equal(detectLanguage({ searchParams: new URLSearchParams('lang=EN'), timezone: 'Europe/Istanbul' }), 'en');
  assert.equal(detectLanguage({ searchParams: new URLSearchParams('lang=xx'), timezone: 'Europe/Istanbul', navLang: 'en-US' }), 'tr');
  assert.equal(detectLanguage({ navLang: 'tr-TR' }), 'tr');
  assert.equal(detectLanguage({ navLang: 'de-DE', timezone: 'Europe/Berlin' }), 'en');
  assert.equal(detectLanguage(), 'tr');
});

test('both languages hold the same texts with the same blanks', () => {
  assert.deepEqual(Object.keys(TEXTS.en).sort(), Object.keys(TEXTS.tr).sort());
  const blanks = (text) => (text.match(/\{\w+\}/g) ?? []).sort();
  for (const [key, text] of Object.entries(TEXTS.tr)) assert.deepEqual(blanks(TEXTS.en[key]), blanks(text), key);
});

for (const page of ['index.html', 'merchant.html']) {
  test(`${page} shows the Turkish texts before any script runs`, () => {
    const html = read(page);
    const spoken = [...html.matchAll(/\sdata-t="(\w+)"[^>]*>([^<]*)</g)];
    assert.ok(spoken.length > 30);
    for (const [, key, text] of spoken) assert.equal(text, TEXTS.tr[key], key);
    for (const [, key, label] of html.matchAll(/data-t-label="(\w+)" aria-label="([^"]*)"/g)) assert.equal(label, TEXTS.tr[key], key);
    assert.equal(html.match(/<title>([^<]+)/)[1], TEXTS.tr[html.match(/data-title="(\w+)"/)[1]]);
  });
}

test('the scripts ask only for texts that exist', () => {
  for (const script of ['app.js', 'merchant.js']) {
    for (const [, key] of read(script).matchAll(/\bt\('(\w+)'/g)) assert.ok(key in TEXTS.tr, `${script}: ${key}`);
  }
});
