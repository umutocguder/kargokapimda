/**
 * Created by 11Hopem
 * Copyright (c) 2026 11hopem. All rights reserved.
 * Licensed under 11Hopem Proprietary License.
 */

import { test, describe, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { createApp } from '../src/app.js';
import { MerchantService } from '../src/services/merchantService.js';
import { MerchantTier } from '../src/models/types.js';

describe('MerchantService & B2B REST API Integration Tests', () => {
  let server;
  let baseUrl;
  let testApiKey;

  before(async () => {
    const app = createApp();
    server = app.server;
    testApiKey = 'kk_live_test_7f9b8c2d1e'; // Default seeded boutique API key

    await new Promise((resolve) => {
      server.listen(0, () => {
        const port = server.address().port;
        baseUrl = `http://localhost:${port}`;
        resolve();
      });
    });
  });

  after(async () => {
    await new Promise((resolve) => server.close(resolve));
  });

  test('MerchantService unit: register, retrieve, and update settings', () => {
    const merchantService = new MerchantService();
    const registered = merchantService.registerMerchant({
      name: 'Vakko Nişantaşı',
      email: 'moda@vakko.com.tr',
      tier: MerchantTier.ENTERPRISE,
      settings: { minBasketAmount: 5000, fittingFeeIfAllReturned: 250 }
    });

    assert.ok(registered.id.startsWith('mch_'));
    assert.ok(registered.apiKey.startsWith('kk_live_'));
    assert.strictEqual(registered.settings.minBasketAmount, 5000);
    assert.strictEqual(registered.settings.fittingFeeIfAllReturned, 250);

    const retrieved = merchantService.getMerchantByApiKey(registered.apiKey);
    assert.strictEqual(retrieved.id, registered.id);

    const updated = merchantService.updateSettings(registered.id, { minBasketAmount: 6000 });
    assert.strictEqual(updated.settings.minBasketAmount, 6000);
  });

  test('POST /api/v1/merchant/register creates new merchant and API key', async () => {
    const res = await fetch(`${baseUrl}/api/v1/merchant/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Beymen Club',
        email: 'digital@beymenclub.com',
        website: 'https://beymenclub.com',
        tier: 'BOUTIQUE',
        settings: { minBasketAmount: 2000, fittingFeeIfAllReturned: 199 }
      })
    });

    assert.strictEqual(res.status, 201);
    const data = await res.json();
    assert.strictEqual(data.success, true);
    assert.ok(data.merchant.apiKey.startsWith('kk_live_'));
    assert.strictEqual(data.merchant.settings.minBasketAmount, 2000);
  });

  test('GET /api/v1/merchant/me authenticates with API key', async () => {
    const res = await fetch(`${baseUrl}/api/v1/merchant/me`, {
      headers: { Authorization: `Bearer ${testApiKey}` }
    });

    assert.strictEqual(res.status, 200);
    const data = await res.json();
    assert.strictEqual(data.merchant.id, 'mch_boutique_01');
    assert.strictEqual(data.merchant.name, 'Nisantasi Moda & Butik');
  });

  test('GET /api/v1/merchant/analytics returns return prevention savings and conversion', async () => {
    const res = await fetch(`${baseUrl}/api/v1/merchant/analytics`, {
      headers: { Authorization: `Bearer ${testApiKey}` }
    });

    assert.strictEqual(res.status, 200);
    const data = await res.json();
    assert.ok(data.analytics);
    assert.strictEqual(typeof data.analytics.conversionRate, 'number');
    assert.strictEqual(typeof data.analytics.estimatedSavedReturnCost, 'number');
    assert.ok(data.analytics.settings);
  });

  test('POST /api/v1/merchant/sessions allows external merchant to create doorstep session', async () => {
    const res = await fetch(`${baseUrl}/api/v1/merchant/sessions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${testApiKey}`
      },
      body: JSON.stringify({
        customerName: 'Banu Özkan',
        customerPhone: '0530 444 33 22',
        deliveryAddress: 'Abdi İpekçi Cad. No: 28 Nişantaşı / İstanbul',
        items: [
          { productId: 'prod-001', variantId: 'v-001-s' },
          { productId: 'prod-001', variantId: 'v-001-m' }
        ]
      })
    });

    assert.strictEqual(res.status, 201);
    const data = await res.json();
    assert.strictEqual(data.success, true);
    assert.strictEqual(data.session.merchantId, 'mch_boutique_01');
    assert.strictEqual(data.session.preAuthAmount, 6900);
  });

  test('PATCH /api/v1/merchant/settings updates merchant rules', async () => {
    const res = await fetch(`${baseUrl}/api/v1/merchant/settings`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${testApiKey}`
      },
      body: JSON.stringify({
        minBasketAmount: 2500,
        fittingFeeIfAllReturned: 179
      })
    });

    assert.strictEqual(res.status, 200);
    const data = await res.json();
    assert.strictEqual(data.settings.minBasketAmount, 2500);
    assert.strictEqual(data.settings.fittingFeeIfAllReturned, 179);
  });
});
