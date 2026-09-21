/**
 * Created by 11hopem (11 Hopem Software Ltd. Şti.)
 * Copyright (c) 2026 11hopem. All rights reserved.
 * Licensed under 11 Hopem Software Proprietary License.
 */

import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import { detectLanguage, I18nEngine, TRANSLATIONS, RAW_PRODUCTS } from '../src/i18n.js';

describe('I18n Engine & Geo/Locale Detection Tests', () => {
  test('should detect Turkish if savedLang is tr', () => {
    const lang = detectLanguage({ savedLang: 'tr', navLang: 'en-US', timezone: 'America/New_York' });
    assert.strictEqual(lang, 'tr');
  });

  test('should detect English if savedLang is en', () => {
    const lang = detectLanguage({ savedLang: 'en', navLang: 'tr-TR', timezone: 'Europe/Istanbul' });
    assert.strictEqual(lang, 'en');
  });

  test('should prioritize URL search params when no savedLang exists', () => {
    const mockParams = new URLSearchParams('lang=en');
    const lang = detectLanguage({ searchParams: mockParams, navLang: 'tr-TR', timezone: 'Europe/Istanbul' });
    assert.strictEqual(lang, 'en');
  });

  test('should detect Turkish when in Europe/Istanbul timezone', () => {
    const lang = detectLanguage({ timezone: 'Europe/Istanbul', navLang: 'en-US' });
    assert.strictEqual(lang, 'tr');
  });

  test('should detect Turkish if browser language is tr-TR', () => {
    const lang = detectLanguage({ navLang: 'tr-TR' });
    assert.strictEqual(lang, 'tr');
  });

  test('should detect English if browser language is en-GB outside Turkey', () => {
    const lang = detectLanguage({ navLang: 'en-GB', timezone: 'Europe/London' });
    assert.strictEqual(lang, 'en');
  });

  test('should detect English for other foreign languages (e.g. de, fr, es)', () => {
    const lang = detectLanguage({ navLang: 'de-DE', timezone: 'Europe/Berlin' });
    assert.strictEqual(lang, 'en');
  });

  test('should translate keys correctly in both TR and EN', () => {
    const engine = new I18nEngine('tr');
    assert.strictEqual(engine.t('hero.title'), 'Kapında Dene,');
    assert.strictEqual(engine.t('card.tryButton'), '⚡ Kapında Dene');

    engine.setLanguage('en');
    assert.strictEqual(engine.t('hero.title'), 'Try at Doorstep,');
    assert.strictEqual(engine.t('card.tryButton'), '⚡ Try at Door');
    assert.strictEqual(engine.t('categories.clothing'), 'Clothing & Coats');
  });

  test('should localize product titles, descriptions, and variants based on selected language', () => {
    const engine = new I18nEngine('tr');
    let products = engine.getLocalizedProducts();
    assert.strictEqual(products[0].title, 'Oversize Kaşmir Yün Kaban');
    assert.strictEqual(products[0].variants[0].size, 'S Beden');

    engine.setLanguage('en');
    products = engine.getLocalizedProducts();
    assert.strictEqual(products[0].title, 'Oversized Cashmere Wool Coat');
    assert.strictEqual(products[0].variants[0].size, 'Size S');
    assert.strictEqual(products[0].category, 'Clothing');
  });

  test('both TR and EN dictionaries should have identical top-level structures', () => {
    const trKeys = Object.keys(TRANSLATIONS.tr).sort();
    const enKeys = Object.keys(TRANSLATIONS.en).sort();
    assert.deepStrictEqual(trKeys, enKeys);
  });
});
