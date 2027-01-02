/**
 * Created by 11Hopem
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { PRODUCTS } from '../src/products.js';
import { TEXTS } from '../src/i18n.js';
import { RULES, TryBagState } from '../src/tryBagState.js';

const coat = { id: 'coat', price: 3000, limit: 3 };
const filled = (...sizes) => {
  const bag = new TryBagState();
  for (const size of sizes) bag.addItem(coat, size);
  return bag;
};

test('the bag holds the price of every size', () => {
  assert.equal(filled('S', 'M').hold(), 6000);
  assert.equal(filled('S', 'M').hold(true), 6000 + RULES.expressFee);
});

test('the same size, a fourth size and a sixth piece are refused', () => {
  const bag = filled('S', 'M', 'L');
  assert.throws(() => bag.addItem(coat, 'M'), /errorTwice/);
  assert.throws(() => bag.addItem(coat, 'XL'), /errorProductFull/);
  bag.addItem({ id: 'boot', price: 100, limit: 2 }, '40');
  bag.addItem({ id: 'boot', price: 100, limit: 2 }, '41');
  assert.throws(() => bag.addItem({ id: 'dress', price: 100, limit: 2 }, '38'), /errorBagFull/);
  for (const key of ['errorTwice', 'errorProductFull', 'errorBagFull']) assert.ok(TEXTS.tr[key]);
});

test('a removed size leaves room again', () => {
  const bag = filled('S', 'M', 'L');
  bag.removeItem('coat-S');
  bag.addItem(coat, 'XL');
  assert.deepEqual(bag.items.map((item) => item.size), ['M', 'L', 'XL']);
});

test('one piece stays, the other is released and waiting costs nothing', () => {
  const bag = filled('S', 'M');
  bag.startSession();
  bag.arrive();
  bag.decide('coat-S', 'RETURNED');
  assert.equal(bag.settle().pending, 1);
  assert.throws(() => bag.finish(), /pending/);
  bag.decide('coat-M', 'KEPT');
  assert.deepEqual(bag.finish(), { hold: 6000, fee: 0, charge: 3000, release: 3000, pending: 0 });
  assert.equal(bag.session.status, 'DONE');
  assert.equal(bag.items.length, 0);
});

test('handing everything back costs the waiting fee, with express on top', () => {
  const bag = filled('S');
  bag.startSession({ express: true });
  assert.equal(bag.session.secondsLeft, RULES.expressMinutes * 60);
  bag.decide('coat-S', 'RETURNED');
  const fee = RULES.waitingFee + RULES.expressFee;
  assert.deepEqual(bag.settle(), { hold: 3099, fee, charge: fee, release: 3099 - fee, pending: 0 });
});

test('no more than the held amount is ever charged', () => {
  const bag = new TryBagState();
  bag.addItem({ id: 'sock', price: 50, limit: 1 }, '40');
  bag.startSession();
  bag.decide('sock-40', 'RETURNED');
  assert.deepEqual(bag.settle(), { hold: 50, fee: RULES.waitingFee, charge: 50, release: 0, pending: 0 });
});

test('an empty bag calls no courier and a made up decision is refused', () => {
  assert.throws(() => new TryBagState().startSession(), /bagEmpty/);
  const bag = filled('S');
  bag.startSession();
  assert.throws(() => bag.decide('coat-S', 'LOST'));
  assert.throws(() => bag.decide('coat-XL', 'KEPT'));
});

test('every sample product has a name and a size label in both languages', () => {
  for (const { id, unit } of PRODUCTS) for (const texts of Object.values(TEXTS)) assert.ok(texts[id] && texts[unit], id);
});
