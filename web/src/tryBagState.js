/**
 * Created by 11Hopem
 * Copyright (c) 2026 11Hopem. All rights reserved.
 * Licensed under 11Hopem Proprietary License.
 */

// Rules of the sample shop. A real shop sets its own.
export const RULES = { bagLimit: 5, waitMinutes: 15, waitingFee: 149, expressMinutes: 30, expressFee: 99 };

// Errors carry a key of src/i18n.js, not a sentence.
export class TryBagState {
  items = [];
  session = null;

  addItem(product, size) {
    const same = this.items.filter((item) => item.productId === product.id);
    if (same.some((item) => item.size === size)) throw new Error('errorTwice');
    if (this.items.length >= RULES.bagLimit) throw new Error('errorBagFull');
    if (same.length >= product.limit) throw new Error('errorProductFull');
    this.items.push({ id: `${product.id}-${size}`, productId: product.id, size, price: product.price, decision: 'PENDING' });
  }

  removeItem(id) {
    this.items = this.items.filter((item) => item.id !== id);
  }

  hold(express = false) {
    return this.items.reduce((sum, item) => sum + item.price, express ? RULES.expressFee : 0);
  }

  startSession({ express = false } = {}) {
    if (!this.items.length) throw new Error('bagEmpty');
    this.session = { status: 'ON_THE_WAY', items: this.items.map((item) => ({ ...item })), hold: this.hold(express), expressFee: express ? RULES.expressFee : 0, secondsLeft: (express ? RULES.expressMinutes : RULES.waitMinutes) * 60 };
    return this.session;
  }

  arrive() {
    this.session.status = 'AT_THE_DOOR';
  }

  decide(id, decision) {
    const item = this.session.items.find((entry) => entry.id === id);
    if (!item || !['KEPT', 'RETURNED'].includes(decision)) throw new Error('unknown decision');
    item.decision = decision;
  }

  // Keeping one piece waives the waiting fee; the express fee stays either way.
  settle() {
    const { items, hold, expressFee } = this.session;
    const of = (decision) => items.filter((item) => item.decision === decision);
    const pending = of('PENDING').length;
    const fee = expressFee + (!pending && !of('KEPT').length ? RULES.waitingFee : 0);
    const charge = Math.min(hold, of('KEPT').reduce((sum, item) => sum + item.price, fee));
    return { hold, fee, charge, release: hold - charge, pending };
  }

  finish() {
    const bill = this.settle();
    if (bill.pending) throw new Error('pending');
    this.session.status = 'DONE';
    this.items = [];
    return bill;
  }
}
