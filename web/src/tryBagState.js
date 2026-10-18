/**
 * Created by 11Hopem
 * Copyright (c) 2026 11hopem. All rights reserved.
 * Licensed under 11Hopem Proprietary License.
 */

export class TryBagState {
  constructor() {
    this.items = [];
    this.maxTotalItems = 5;
    this.activeSession = null;
  }

  addItem(product, variant) {
    if (this.items.length >= this.maxTotalItems) {
      throw new Error(`En fazla ${this.maxTotalItems} adet deneme ürünü ekleyebilirsiniz.`);
    }

    const existingVariant = this.items.find(i => i.productId === product.id && i.variantId === variant.id);
    if (existingVariant) {
      throw new Error('Bu beden zaten deneme sepetinizde ekli.');
    }

    const productVariantsInBag = this.items.filter(i => i.productId === product.id);
    if (productVariantsInBag.length >= (product.maxTryQtyPerItem || 3)) {
      throw new Error(`Bu üründen en fazla ${product.maxTryQtyPerItem || 3} farklı beden kapıda denenebilir.`);
    }

    const item = {
      id: `bag-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      productId: product.id,
      title: product.title,
      brand: product.brand,
      variantId: variant.id,
      size: variant.size,
      color: variant.color,
      price: product.price,
      originalPrice: product.originalPrice,
      image: product.images[0],
      decision: 'PENDING' // PENDING, KEPT, RETURNED
    };

    this.items.push(item);
    return item;
  }

  removeItem(itemId) {
    this.items = this.items.filter(i => i.id !== itemId);
    return this.items;
  }

  clearBag() {
    this.items = [];
  }

  getTotalPreAuthAmount(tier = 'STANDARD', expressFee = 99) {
    const itemsTotal = this.items.reduce((sum, item) => sum + item.price, 0);
    return tier === 'VIP_EXPRESS' ? itemsTotal + expressFee : itemsTotal;
  }

  getItems() {
    return this.items;
  }

  startDoorstepSession(customerDetails, courierInfo = null, options = {}) {
    if (this.items.length === 0) {
      throw new Error('Deneme sepetiniz boş.');
    }

    const tier = options.tier || 'STANDARD';
    const expressFee = tier === 'VIP_EXPRESS' ? (options.expressFee || 99) : 0;
    const fittingFeeIfAllReturned = options.fittingFeeIfAllReturned || 149;
    const preAuthAmount = this.getTotalPreAuthAmount(tier, expressFee);
    const sessionId = `ses-web-${Date.now()}`;

    this.activeSession = {
      id: sessionId,
      status: 'DISPATCHED', // DISPATCHED -> AT_DOOR -> FITTING -> COMPLETED
      tier,
      customer: customerDetails,
      items: this.items.map(i => ({ ...i, decision: 'PENDING' })),
      courier: courierInfo || {
        name: 'Ahmet Yılmaz',
        phone: '0555 301 22 11',
        rating: 4.96,
        vehicle: tier === 'VIP_EXPRESS' ? 'VIP Elektrikli Moto-Kurye' : 'Elektrikli Kargo Scooter',
        plate: '34 KK 7810'
      },
      preAuthAmount,
      expressFee,
      fittingFeeIfAllReturned,
      fittingTimeRemainingSeconds: tier === 'VIP_EXPRESS' ? 30 * 60 : 15 * 60,
      createdAt: new Date().toISOString()
    };

    return this.activeSession;
  }

  markDoorstepArrived() {
    if (!this.activeSession) throw new Error('Aktif seans yok');
    this.activeSession.status = 'FITTING_IN_PROGRESS';
    return this.activeSession;
  }

  setItemDecision(itemId, decision) {
    if (!this.activeSession) throw new Error('Aktif seans yok');
    if (!['KEPT', 'RETURNED', 'PENDING'].includes(decision)) {
      throw new Error('Geçersiz karar tipi');
    }

    const target = this.activeSession.items.find(i => i.id === itemId);
    if (!target) throw new Error('Ürün bulunamadı');

    target.decision = decision;
    return this.calculateLiveSettlement();
  }

  calculateLiveSettlement() {
    if (!this.activeSession) return null;

    let keptTotal = 0;
    let returnedTotal = 0;
    let keptCount = 0;
    let pendingCount = 0;

    this.activeSession.items.forEach(item => {
      if (item.decision === 'KEPT') {
        keptTotal += item.price;
        keptCount++;
      } else if (item.decision === 'RETURNED') {
        returnedTotal += item.price;
      } else {
        pendingCount++;
      }
    });

    const allDecided = pendingCount === 0;
    let toChargeAmount = 0;
    let feeCharged = 0;
    let feeWaived = false;

    if (allDecided) {
      if (keptCount === 0) {
        feeCharged = this.activeSession.fittingFeeIfAllReturned + (this.activeSession.expressFee || 0);
        feeWaived = false;
        toChargeAmount = Math.min(feeCharged, this.activeSession.preAuthAmount);
      } else {
        feeWaived = true;
        feeCharged = this.activeSession.expressFee || 0;
        toChargeAmount = keptTotal + feeCharged;
      }
    } else {
      toChargeAmount = keptTotal;
    }

    const toRefundAmount = Math.max(0, this.activeSession.preAuthAmount - toChargeAmount);

    return {
      preAuthAmount: this.activeSession.preAuthAmount,
      toChargeAmount,
      toRefundAmount,
      feeCharged,
      feeWaived,
      pendingCount,
      allDecided
    };
  }

  completeSession() {
    if (!this.activeSession) throw new Error('Aktif seans yok');
    const settlement = this.calculateLiveSettlement();

    if (!settlement.allDecided) {
      throw new Error('Lütfen tüm ürünler için Al/İade kararını veriniz.');
    }

    this.activeSession.status = 'COMPLETED';
    this.activeSession.settlement = {
      completedAt: new Date().toISOString(),
      receiptNumber: `KP-${Date.now().toString().slice(-8)}`,
      ...settlement
    };

    const finished = { ...this.activeSession };
    this.clearBag();
    return finished;
  }
}
