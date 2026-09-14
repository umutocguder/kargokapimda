/**
 * Created by 11hopem (11 Hopem Software Ltd. Şti.)
 * Copyright (c) 2026 11hopem. All rights reserved.
 * Licensed under 11 Hopem Software Proprietary License.
 */

import { SessionStatus, ItemStatus } from '../models/types.js';

export class TrySessionService {
  constructor(catalogService, paymentService, courierService) {
    this.catalogService = catalogService;
    this.paymentService = paymentService;
    this.courierService = courierService;
    this.sessions = new Map();
  }

  createSession({
    customerName,
    customerPhone,
    deliveryAddress,
    items, // Array of { productId, variantId }
    requestedSlot = 'En Hızlı (30 Dakikada Kapında)'
  }) {
    if (!items || items.length === 0) {
      throw new Error('At least one item must be selected for try-at-door session');
    }

    if (items.length > 5) {
      throw new Error('Maximum 5 items can be requested in a single try-at-door session');
    }

    let preAuthTotal = 0;
    const sessionItems = [];

    for (const item of items) {
      const match = this.catalogService.findVariant(item.productId, item.variantId);
      if (!match) {
        throw new Error(`Product or variant not found: ${item.productId}/${item.variantId}`);
      }

      const { product, variant } = match;
      if (variant.stock <= 0) {
        throw new Error(`Variant ${variant.size} for ${product.title} is out of stock`);
      }

      preAuthTotal += product.price;

      sessionItems.push({
        id: `item-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
        productId: product.id,
        title: product.title,
        brand: product.brand,
        variantId: variant.id,
        size: variant.size,
        color: variant.color,
        price: product.price,
        image: product.images[0],
        status: ItemStatus.PENDING_TRY
      });
    }

    const sessionId = `ses-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
    const courier = this.courierService.assignNearestCourier(deliveryAddress);
    const otpCode = this.courierService.generateDoorstepOtp();

    // Authorize hold on customer card
    const preAuthTx = this.paymentService.authorizeHold(sessionId, preAuthTotal);

    const session = {
      id: sessionId,
      status: SessionStatus.REQUESTED,
      customer: {
        name: customerName,
        phone: customerPhone,
        address: deliveryAddress
      },
      requestedSlot,
      items: sessionItems,
      courier,
      otpCode,
      preAuthTxId: preAuthTx.id,
      preAuthAmount: preAuthTotal,
      fittingDurationMinutes: 15,
      fittingStartedAt: null,
      fittingExpiresAt: null,
      settlement: null,
      createdAt: new Date().toISOString()
    };

    // Transition to DISPATCHED
    session.status = SessionStatus.DISPATCHED;
    this.sessions.set(sessionId, session);

    return session;
  }

  courierArrived(sessionId, providedOtp) {
    const session = this.sessions.get(sessionId);
    if (!session) {
      throw new Error(`Session not found: ${sessionId}`);
    }

    if (session.status !== SessionStatus.DISPATCHED && session.status !== SessionStatus.COURIER_ASSIGNED) {
      throw new Error(`Cannot start fitting from state ${session.status}`);
    }

    if (session.otpCode !== providedOtp) {
      throw new Error('Invalid OTP code. Courier verification failed.');
    }

    const now = new Date();
    const expires = new Date(now.getTime() + session.fittingDurationMinutes * 60 * 1000);

    session.status = SessionStatus.FITTING_IN_PROGRESS;
    session.fittingStartedAt = now.toISOString();
    session.fittingExpiresAt = expires.toISOString();

    return session;
  }

  settleSession(sessionId, keptVariantIds = []) {
    const session = this.sessions.get(sessionId);
    if (!session) {
      throw new Error(`Session not found: ${sessionId}`);
    }

    if (session.status !== SessionStatus.FITTING_IN_PROGRESS && session.status !== SessionStatus.AT_DOOR) {
      throw new Error(`Session cannot be settled in state ${session.status}`);
    }

    let finalChargedAmount = 0;
    const keptItems = [];
    const returnedItems = [];

    session.items.forEach(item => {
      if (keptVariantIds.includes(item.variantId) || keptVariantIds.includes(item.id)) {
        item.status = ItemStatus.KEPT;
        finalChargedAmount += item.price;
        keptItems.push(item);
      } else {
        item.status = ItemStatus.RETURNED;
        returnedItems.push(item);
      }
    });

    const paymentResult = this.paymentService.settlePayment(sessionId, finalChargedAmount);

    session.status = SessionStatus.COMPLETED;
    session.settlement = {
      completedAt: new Date().toISOString(),
      keptItemsCount: keptItems.length,
      returnedItemsCount: returnedItems.length,
      totalPreAuthorized: session.preAuthAmount,
      finalChargedAmount,
      refundedAmount: paymentResult.releasedAmount,
      keptItems,
      returnedItems,
      receiptNumber: `KP-${Date.now().toString().slice(-8)}`,
      paymentTransactionId: paymentResult.transactionId
    };

    return session;
  }

  getSession(sessionId) {
    return this.sessions.get(sessionId) || null;
  }

  getAllSessions() {
    return Array.from(this.sessions.values());
  }
}
