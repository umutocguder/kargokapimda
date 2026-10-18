/**
 * Created by 11Hopem
 * Copyright (c) 2026 11hopem. All rights reserved.
 * Licensed under 11Hopem Proprietary License.
 */

export const SessionStatus = Object.freeze({
  REQUESTED: 'REQUESTED',
  COURIER_ASSIGNED: 'COURIER_ASSIGNED',
  DISPATCHED: 'DISPATCHED',
  AT_DOOR: 'AT_DOOR',
  FITTING_IN_PROGRESS: 'FITTING_IN_PROGRESS',
  SETTLING: 'SETTLING',
  COMPLETED: 'COMPLETED',
  CANCELLED: 'CANCELLED',
  EXPIRED: 'EXPIRED'
});

export const ItemStatus = Object.freeze({
  PENDING_TRY: 'PENDING_TRY',
  KEPT: 'KEPT',
  RETURNED: 'RETURNED'
});

export const PaymentStatus = Object.freeze({
  PRE_AUTHORIZED: 'PRE_AUTHORIZED',
  PARTIALLY_CAPTURED: 'PARTIALLY_CAPTURED',
  FULLY_CAPTURED: 'FULLY_CAPTURED',
  VOIDED: 'VOIDED',
  REFUNDED: 'REFUNDED'
});

export const FittingTier = Object.freeze({
  STANDARD: 'STANDARD',
  VIP_EXPRESS: 'VIP_EXPRESS'
});

export const MerchantTier = Object.freeze({
  STARTER: 'STARTER',
  BOUTIQUE: 'BOUTIQUE',
  ENTERPRISE: 'ENTERPRISE'
});

