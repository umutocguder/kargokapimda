/**
 * Created by 11Hopem
 * Copyright (c) 2026 11hopem. All rights reserved.
 * Licensed under 11Hopem Proprietary License.
 */

import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import { CatalogService } from '../src/services/catalogService.js';
import { PaymentService } from '../src/services/paymentService.js';
import { CourierService } from '../src/services/courierService.js';
import { TrySessionService } from '../src/services/trySessionService.js';
import { SessionStatus, ItemStatus } from '../src/models/types.js';

describe('TrySessionService - Try Before You Buy Doorstep Workflow', () => {
  function createTestEngine() {
    const catalog = new CatalogService();
    const payment = new PaymentService();
    const courier = new CourierService();
    const service = new TrySessionService(catalog, payment, courier);
    return { catalog, payment, courier, service };
  }

  test('should create try-at-door session with multi-size selection and hold pre-auth', () => {
    const { service } = createTestEngine();

    // Customer wants to try S and M sizes of the wool coat
    const session = service.createSession({
      customerName: 'Ayşe Kaya',
      customerPhone: '0532 111 22 33',
      deliveryAddress: 'Levent Mah. Cömert Sok. No: 14/8 Beşiktaş / İstanbul',
      items: [
        { productId: 'prod-001', variantId: 'v-001-s' },
        { productId: 'prod-001', variantId: 'v-001-m' }
      ]
    });

    assert.ok(session.id.startsWith('ses-'));
    assert.strictEqual(session.status, SessionStatus.DISPATCHED);
    assert.strictEqual(session.items.length, 2);
    // 3450 * 2 = 6900 TL
    assert.strictEqual(session.preAuthAmount, 6900);
    assert.ok(session.courier);
    assert.ok(session.otpCode);
  });

  test('should enforce max 5 items per try-at-door session rule', () => {
    const { service } = createTestEngine();

    assert.throws(() => {
      service.createSession({
        customerName: 'Ali Demir',
        customerPhone: '0555 123 45 67',
        deliveryAddress: 'Kadıköy / İstanbul',
        items: [
          { productId: 'prod-001', variantId: 'v-001-s' },
          { productId: 'prod-001', variantId: 'v-001-m' },
          { productId: 'prod-002', variantId: 'v-002-41' },
          { productId: 'prod-002', variantId: 'v-002-42' },
          { productId: 'prod-004', variantId: 'v-004-36' },
          { productId: 'prod-004', variantId: 'v-004-38' } // 6th item
        ]
      });
    }, /Maximum 5 items/);
  });

  test('should start 15-minute fitting countdown when courier arrives and OTP matches', () => {
    const { service } = createTestEngine();
    const session = service.createSession({
      customerName: 'Zeynep Aksoy',
      customerPhone: '0533 999 88 77',
      deliveryAddress: 'Nişantaşı / İstanbul',
      items: [{ productId: 'prod-001', variantId: 'v-001-s' }]
    });

    // Wrong OTP should fail
    assert.throws(() => {
      service.courierArrived(session.id, '9999');
    }, /Invalid OTP/);

    // Correct OTP succeeds and starts 15-minute window
    const active = service.courierArrived(session.id, session.otpCode);
    assert.strictEqual(active.status, SessionStatus.FITTING_IN_PROGRESS);
    assert.ok(active.fittingStartedAt);
    assert.ok(active.fittingExpiresAt);

    const started = new Date(active.fittingStartedAt).getTime();
    const expires = new Date(active.fittingExpiresAt).getTime();
    assert.strictEqual(expires - started, 15 * 60 * 1000);
  });

  test('should complete settlement: customer keeps 1 size, returns the other, instant card charge & refund', () => {
    const { service } = createTestEngine();

    const session = service.createSession({
      customerName: 'Cemil Yıldız',
      customerPhone: '0544 555 66 77',
      deliveryAddress: 'Moda Kadıköy / İstanbul',
      items: [
        { productId: 'prod-001', variantId: 'v-001-s' }, // 3450 TL
        { productId: 'prod-001', variantId: 'v-001-m' }  // 3450 TL
      ]
    });

    service.courierArrived(session.id, session.otpCode);

    // Customer tried both in 10 minutes, decided size 'M' fits perfectly, returns size 'S'
    const completed = service.settleSession(session.id, ['v-001-m']);

    assert.strictEqual(completed.status, SessionStatus.COMPLETED);
    assert.strictEqual(completed.settlement.keptItemsCount, 1);
    assert.strictEqual(completed.settlement.returnedItemsCount, 1);
    assert.strictEqual(completed.settlement.finalChargedAmount, 3450);
    assert.strictEqual(completed.settlement.refundedAmount, 3450);
    assert.ok(completed.settlement.receiptNumber.startsWith('KP-'));

    // Check item statuses
    const kept = completed.items.find(i => i.variantId === 'v-001-m');
    const returned = completed.items.find(i => i.variantId === 'v-001-s');
    assert.strictEqual(kept.status, ItemStatus.KEPT);
    assert.strictEqual(returned.status, ItemStatus.RETURNED);
    assert.strictEqual(completed.settlement.feeWaived, true);
    assert.strictEqual(completed.settlement.feeCharged, 0);
  });

  test('should deduct fitting fee when customer returns all items at door', () => {
    const { service } = createTestEngine();

    const session = service.createSession({
      customerName: 'Melis Gür',
      customerPhone: '0532 999 00 11',
      deliveryAddress: 'Bebek / İstanbul',
      items: [{ productId: 'prod-001', variantId: 'v-001-s' }], // 3450 TL
      fittingFeeIfAllReturned: 149
    });

    service.courierArrived(session.id, session.otpCode);

    // Customer tried and returned all items
    const completed = service.settleSession(session.id, []);

    assert.strictEqual(completed.status, SessionStatus.COMPLETED);
    assert.strictEqual(completed.settlement.keptItemsCount, 0);
    assert.strictEqual(completed.settlement.returnedItemsCount, 1);
    assert.strictEqual(completed.settlement.feeWaived, false);
    assert.strictEqual(completed.settlement.feeCharged, 149);
    assert.strictEqual(completed.settlement.finalChargedAmount, 149);
    assert.strictEqual(completed.settlement.refundedAmount, 3450 - 149);
  });

  test('should handle VIP Express tier with 30-minute window and express courier fee', () => {
    const { service } = createTestEngine();

    const session = service.createSession({
      customerName: 'Emre Şahin',
      customerPhone: '0533 111 22 33',
      deliveryAddress: 'Levent / İstanbul',
      tier: 'VIP_EXPRESS',
      items: [{ productId: 'prod-001', variantId: 'v-001-s' }] // 3450 TL
    });

    assert.strictEqual(session.tier, 'VIP_EXPRESS');
    assert.strictEqual(session.fittingDurationMinutes, 30);
    assert.strictEqual(session.expressCourierFee, 99);
    assert.strictEqual(session.preAuthAmount, 3450 + 99);

    const arrived = service.courierArrived(session.id, session.otpCode);
    const started = new Date(arrived.fittingStartedAt).getTime();
    const expires = new Date(arrived.fittingExpiresAt).getTime();
    assert.strictEqual(expires - started, 30 * 60 * 1000);
  });

  test('should enforce minBasketAmount when configured', () => {
    const { service } = createTestEngine();

    assert.throws(() => {
      service.createSession({
        customerName: 'Test User',
        customerPhone: '0555 000 00 00',
        deliveryAddress: 'Kadıköy',
        minBasketAmount: 5000,
        items: [{ productId: 'prod-001', variantId: 'v-001-s' }] // 3450 TL < 5000 TL
      });
    }, /Minimum basket amount for try-at-door service is ₺5000/);
  });
});

