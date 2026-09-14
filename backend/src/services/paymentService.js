/**
 * Created by 11hopem (11 Hopem Software Ltd. Şti.)
 * Copyright (c) 2026 11hopem. All rights reserved.
 * Licensed under 11 Hopem Software Proprietary License.
 */

import { PaymentStatus } from '../models/types.js';

export class PaymentService {
  constructor() {
    this.transactions = new Map();
  }

  authorizeHold(sessionId, amount, cardMask = '**** **** **** 4242') {
    if (amount <= 0) {
      throw new Error('Pre-authorization amount must be greater than zero');
    }

    const txId = `tx-auth-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
    const tx = {
      id: txId,
      sessionId,
      type: 'PRE_AUTH_HOLD',
      amount,
      cardMask,
      status: PaymentStatus.PRE_AUTHORIZED,
      capturedAmount: 0,
      releasedAmount: 0,
      createdAt: new Date().toISOString()
    };

    this.transactions.set(sessionId, tx);
    return tx;
  }

  settlePayment(sessionId, finalChargedAmount) {
    const tx = this.transactions.get(sessionId);
    if (!tx) {
      throw new Error(`No pre-authorization found for session ${sessionId}`);
    }

    if (finalChargedAmount > tx.amount) {
      throw new Error(`Charged amount (${finalChargedAmount}) exceeds authorized hold (${tx.amount})`);
    }

    const refundAmount = tx.amount - finalChargedAmount;

    tx.capturedAmount = finalChargedAmount;
    tx.releasedAmount = refundAmount;
    tx.status = finalChargedAmount === 0 
      ? PaymentStatus.VOIDED 
      : (finalChargedAmount === tx.amount ? PaymentStatus.FULLY_CAPTURED : PaymentStatus.PARTIALLY_CAPTURED);
    tx.settledAt = new Date().toISOString();

    return {
      transactionId: tx.id,
      status: tx.status,
      preAuthAmount: tx.amount,
      capturedAmount: tx.capturedAmount,
      releasedAmount: tx.releasedAmount,
      currency: 'TRY',
      settledAt: tx.settledAt
    };
  }

  getTransaction(sessionId) {
    return this.transactions.get(sessionId) || null;
  }
}
