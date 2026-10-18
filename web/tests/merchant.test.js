/**
 * Created by 11Hopem
 * Copyright (c) 2026 11hopem. All rights reserved.
 * Licensed under 11Hopem Proprietary License.
 */

import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const webDir = path.resolve(__dirname, '..');

describe('B2B Merchant Portal & Embed Widget Verification', () => {
  test('merchant.html should exist and contain return prevention analytics and embed code', () => {
    const htmlPath = path.join(webDir, 'merchant.html');
    assert.ok(fs.existsSync(htmlPath), 'merchant.html must exist');

    const content = fs.readFileSync(htmlPath, 'utf-8');
    assert.ok(content.includes('Created by 11Hopem'), 'Must include 11Hopem header');
    assert.ok(content.includes('Kapıda Satış Dönüşümü') || content.includes('Doorstep Conversion'), 'Must include conversion metric');
    assert.ok(content.includes('Önlenen İade Maliyeti') || content.includes('Prevented Return Cost'), 'Must include return savings metric');
    assert.ok(content.includes('data-merchant-id'), 'Must include merchant id attribute');
    assert.ok(content.includes('embed.js'), 'Must link to embed.js');
    assert.ok(content.includes('kk_live_test_7f9b8c2d1e'), 'Must provide API key');
  });

  test('embed.js should exist and provide KargoKapimdaWidget class', () => {
    const embedPath = path.join(webDir, 'embed.js');
    assert.ok(fs.existsSync(embedPath), 'embed.js must exist');

    const content = fs.readFileSync(embedPath, 'utf-8');
    assert.ok(content.includes('Created by 11Hopem'), 'Must include 11Hopem header');
    assert.ok(content.includes('class KargoKapimdaWidget'), 'Must define KargoKapimdaWidget');
    assert.ok(content.includes('kk-try-button'), 'Must define widget button style');
    assert.ok(content.includes('Kapında 2-3 Beden Dene'), 'Must contain try button text');
  });
});
