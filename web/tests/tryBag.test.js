/**
 * Created by 11Hopem
 * Copyright (c) 2026 11hopem. All rights reserved.
 * Licensed under 11Hopem Proprietary License.
 */

import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import { TryBagState } from '../src/tryBagState.js';

describe('TryBagState Client Logic Tests', () => {
  const dummyProduct = {
    id: 'p-100',
    title: 'Kaşmir Kaban',
    brand: 'Maison Blanc',
    price: 3000,
    originalPrice: 4000,
    images: ['https://example.com/coat.jpg'],
    maxTryQtyPerItem: 3
  };

  test('should allow adding multiple sizes of same product up to item limit', () => {
    const bag = new TryBagState();
    bag.addItem(dummyProduct, { id: 'v-s', size: 'S', color: 'Camel' });
    bag.addItem(dummyProduct, { id: 'v-m', size: 'M', color: 'Camel' });

    assert.strictEqual(bag.getItems().length, 2);
    assert.strictEqual(bag.getTotalPreAuthAmount(), 6000);
  });

  test('should block duplicate size addition', () => {
    const bag = new TryBagState();
    bag.addItem(dummyProduct, { id: 'v-s', size: 'S', color: 'Camel' });

    assert.throws(() => {
      bag.addItem(dummyProduct, { id: 'v-s', size: 'S', color: 'Camel' });
    }, /zaten deneme sepetinizde ekli/);
  });

  test('should enforce max 5 items in total bag', () => {
    const bag = new TryBagState();
    for (let i = 0; i < 5; i++) {
      bag.addItem(
        { id: `p-${i}`, title: `Item ${i}`, price: 100, images: [''], maxTryQtyPerItem: 3 },
        { id: `v-${i}`, size: 'M', color: 'Black' }
      );
    }
    assert.strictEqual(bag.getItems().length, 5);

    assert.throws(() => {
      bag.addItem(
        { id: 'p-extra', title: 'Extra', price: 100, images: [''], maxTryQtyPerItem: 3 },
        { id: 'v-extra', size: 'L', color: 'Black' }
      );
    }, /En fazla 5 adet/);
  });

  test('should calculate live settlement when customer keeps 1 item and returns 1 item', () => {
    const bag = new TryBagState();
    bag.addItem(dummyProduct, { id: 'v-s', size: 'S', color: 'Camel' });
    bag.addItem(dummyProduct, { id: 'v-m', size: 'M', color: 'Camel' });

    const session = bag.startDoorstepSession({ name: 'Ali', phone: '0555' });
    bag.markDoorstepArrived();

    const items = session.items;
    bag.setItemDecision(items[0].id, 'RETURNED');
    bag.setItemDecision(items[1].id, 'KEPT');

    const live = bag.calculateLiveSettlement();
    assert.strictEqual(live.toChargeAmount, 3000);
    assert.strictEqual(live.toRefundAmount, 3000);
    assert.strictEqual(live.allDecided, true);

    const completed = bag.completeSession();
    assert.strictEqual(completed.status, 'COMPLETED');
    assert.strictEqual(completed.settlement.toChargeAmount, 3000);
    assert.strictEqual(completed.settlement.feeWaived, true);
    assert.strictEqual(completed.settlement.feeCharged, 0);
    assert.strictEqual(bag.getItems().length, 0); // Bag cleared
  });

  test('should charge fitting fee when customer returns all items at doorstep', () => {
    const bag = new TryBagState();
    bag.addItem(dummyProduct, { id: 'v-s', size: 'S', color: 'Camel' });

    const session = bag.startDoorstepSession({ name: 'Zeynep', phone: '0533' }, null, { fittingFeeIfAllReturned: 149 });
    bag.markDoorstepArrived();

    bag.setItemDecision(session.items[0].id, 'RETURNED');
    const live = bag.calculateLiveSettlement();

    assert.strictEqual(live.toChargeAmount, 149);
    assert.strictEqual(live.toRefundAmount, 3000 - 149);
    assert.strictEqual(live.feeWaived, false);
    assert.strictEqual(live.feeCharged, 149);

    const completed = bag.completeSession();
    assert.strictEqual(completed.settlement.toChargeAmount, 149);
  });

  test('should configure VIP Express tier with express fee and 30-min window', () => {
    const bag = new TryBagState();
    bag.addItem(dummyProduct, { id: 'v-s', size: 'S', color: 'Camel' });

    const session = bag.startDoorstepSession(
      { name: 'VIP Customer', phone: '0532' },
      null,
      { tier: 'VIP_EXPRESS', expressFee: 99 }
    );

    assert.strictEqual(session.tier, 'VIP_EXPRESS');
    assert.strictEqual(session.preAuthAmount, 3000 + 99);
    assert.strictEqual(session.fittingTimeRemainingSeconds, 30 * 60);
  });
});

