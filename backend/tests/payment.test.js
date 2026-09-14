/**
 * Created by 11hopem (11 Hopem Software Ltd. Şti.)
 * Copyright (c) 2026 11hopem. All rights reserved.
 * Licensed under 11 Hopem Software Proprietary License.
 */

import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import { PaymentService } from '../src/services/paymentService.js';
import { PaymentStatus } from '../src/models/types.js';

describe('PaymentService Tests', () => {
  test('should authorize pre-authorization hold successfully', () => {
    const payment = new PaymentService();
    const tx = payment.authorizeHold('ses-test-1', 5940);
    assert.strictEqual(tx.sessionId, 'ses-test-1');
    assert.strictEqual(tx.amount, 5940);
    assert.strictEqual(tx.status, PaymentStatus.PRE_AUTHORIZED);
  });

  test('should reject non-positive authorization amounts', () => {
    const payment = new PaymentService();
    assert.throws(() => {
      payment.authorizeHold('ses-test-2', 0);
    }, /must be greater than zero/);
  });

  test('should partially capture payment when only some items are kept', () => {
    const payment = new PaymentService();
    payment.authorizeHold('ses-test-3', 5940);

    // Customer keeps 1 item worth 3450 TL, returns the other (2490 TL)
    const result = payment.settlePayment('ses-test-3', 3450);
    assert.strictEqual(result.capturedAmount, 3450);
    assert.strictEqual(result.releasedAmount, 2490);
    assert.strictEqual(result.status, PaymentStatus.PARTIALLY_CAPTURED);
  });

  test('should void hold when all items are returned at door', () => {
    const payment = new PaymentService();
    payment.authorizeHold('ses-test-4', 2490);

    const result = payment.settlePayment('ses-test-4', 0);
    assert.strictEqual(result.capturedAmount, 0);
    assert.strictEqual(result.releasedAmount, 2490);
    assert.strictEqual(result.status, PaymentStatus.VOIDED);
  });

  test('should reject settlement exceeding pre-authorized amount', () => {
    const payment = new PaymentService();
    payment.authorizeHold('ses-test-5', 2000);

    assert.throws(() => {
      payment.settlePayment('ses-test-5', 2500);
    }, /exceeds authorized hold/);
  });
});
