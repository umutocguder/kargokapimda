/**
 * Created by 11hopem (11 Hopem Software Ltd. Şti.)
 * Copyright (c) 2026 11hopem. All rights reserved.
 * Licensed under 11 Hopem Software Proprietary License.
 */

import { test, describe, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { createApp } from '../src/app.js';

describe('HTTP REST API Integration Tests', () => {
  let server;
  let baseUrl;

  before(async () => {
    const app = createApp();
    server = app.server;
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

  test('GET /health returns healthy status', async () => {
    const res = await fetch(`${baseUrl}/health`);
    assert.strictEqual(res.status, 200);
    const data = await res.json();
    assert.strictEqual(data.status, 'ok');
  });

  test('GET /api/catalog returns products list', async () => {
    const res = await fetch(`${baseUrl}/api/catalog`);
    assert.strictEqual(res.status, 200);
    const data = await res.json();
    assert.ok(data.count >= 5);
    assert.ok(Array.isArray(data.products));
  });

  test('GET /api/catalog/:id returns product details', async () => {
    const res = await fetch(`${baseUrl}/api/catalog/prod-001`);
    assert.strictEqual(res.status, 200);
    const data = await res.json();
    assert.strictEqual(data.product.id, 'prod-001');
  });

  test('Full doorstep session lifecycle: Create -> Arrive -> Settle via HTTP', async () => {
    // 1. Create session
    const createRes = await fetch(`${baseUrl}/api/sessions/create`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        customerName: 'Selin Erdem',
        customerPhone: '0535 000 11 22',
        deliveryAddress: 'Etiler / İstanbul',
        items: [
          { productId: 'prod-002', variantId: 'v-002-41' },
          { productId: 'prod-002', variantId: 'v-002-42' }
        ]
      })
    });

    assert.strictEqual(createRes.status, 201);
    const created = await createRes.json();
    const sessionId = created.session.id;
    const otp = created.session.otpCode;
    assert.ok(sessionId);
    assert.strictEqual(created.session.preAuthAmount, 2490 * 2);

    // 2. Courier arrives
    const arriveRes = await fetch(`${baseUrl}/api/sessions/${sessionId}/arrive`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ otp })
    });
    assert.strictEqual(arriveRes.status, 200);
    const arrived = await arriveRes.json();
    assert.strictEqual(arrived.session.status, 'FITTING_IN_PROGRESS');

    // 3. Settle session (keep 41, return 42)
    const settleRes = await fetch(`${baseUrl}/api/sessions/${sessionId}/settle`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ keptVariantIds: ['v-002-41'] })
    });
    assert.strictEqual(settleRes.status, 200);
    const settled = await settleRes.json();
    assert.strictEqual(settled.session.status, 'COMPLETED');
    assert.strictEqual(settled.session.settlement.finalChargedAmount, 2490);
    assert.strictEqual(settled.session.settlement.refundedAmount, 2490);
  });
});
