/**
 * Created by 11Hopem
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { monthlyCost } from '../src/returnCost.js';

const read = (file) => readFileSync(new URL(`../${file}`, import.meta.url), 'utf8');

test('the monthly cost follows the numbers of the shop', () => {
  const shop = { orders: '500', returnRate: '30', returnCost: '120', trialShare: '40', waitCost: '25' };
  assert.deepEqual(monthlyCost(shop), { today: 18000, withTrial: 15800, saved: 2200 });
  assert.equal(monthlyCost({ ...shop, waitCost: '50' }).saved, -2800);
});

test('empty, negative and impossible numbers stay harmless', () => {
  assert.deepEqual(monthlyCost({ orders: '', returnRate: 'x', returnCost: '-5', trialShare: '', waitCost: '' }), { today: 0, withTrial: 0, saved: 0 });
  assert.equal(monthlyCost({ orders: 10, returnRate: 900, returnCost: 1, trialShare: 0, waitCost: 0 }).today, 10);
});

// Just enough of a page for the button to run in Node.
class Node {
  children = []; attributes = {}; handlers = {}; lang = '';
  append(...children) { this.children.push(...children); }
  replaceChildren(...children) { this.children = children; }
  setAttribute(name, value) { this.attributes[name] = String(value); }
  getAttribute(name) { return this.attributes[name] ?? null; }
  addEventListener(type, run) { this.handlers[type] = run; }
  dispatchEvent(event) { this.handlers[event.type]?.(event); return !event.defaultPrevented; }
  attachShadow() { this.shadowRoot = new Node(); return this.shadowRoot; }
  showModal() { this.open = true; }
  close() { this.open = false; }
  click() { if (!this.disabled) this.handlers.click(); }
  inside(test) { return this.children.flatMap((child) => (child instanceof Node ? [...(test(child) ? [child] : []), ...child.inside(test)] : [])); }
}
let Button;
Object.assign(globalThis, {
  HTMLElement: Node, CSSStyleSheet: class { replaceSync() {} }, customElements: { define: (name, type) => { Button = type; } },
  document: { documentElement: { lang: 'tr' }, createElement: (tag) => Object.assign(new Node(), { tag }) }
});
await import('../embed.js');

const mount = (attributes) => {
  const host = new Button();
  for (const [name, value] of Object.entries(attributes)) host.setAttribute(name, value);
  host.connectedCallback();
  const buttons = host.shadowRoot.inside((node) => node.tag === 'button');
  const press = (label) => buttons.find((button) => button.textContent === label).click();
  return { host, press, dialog: host.shadowRoot.children[1], texts: () => host.shadowRoot.inside((node) => node.textContent && !node.hidden).map((node) => node.textContent), size: (label) => buttons.find((button) => button.textContent === label) };
};
const product = { name: '<b>Kaban</b>', price: '3450', sizes: 'S, M, L', max: '2', minutes: '20', fee: '149' };

test('the button hands the chosen sizes to the shop, in the order of the shop', () => {
  const { host, press, size, dialog } = mount(product);
  let got;
  host.addEventListener('11doors:sizes', (event) => { event.preventDefault(); got = event.detail; });
  press('Kapında dene');
  assert.equal(dialog.open, true);
  press('L');
  press('S');
  assert.equal(size('M').disabled, true);
  press('Seçimi gönder');
  assert.deepEqual(got.sizes, ['S', 'L']);
  assert.equal(got.price, 3450);
  assert.equal(dialog.open, false);
});

test('a shop that does not listen is told so, and no order is claimed', () => {
  const { press, texts, dialog } = mount(product);
  press('Kapında dene');
  press('M');
  assert.ok(!texts().some((text) => text.includes('gönderilmedi')));
  press('Seçimi gönder');
  assert.ok(texts().some((text) => text.includes('Seçimin gönderilmedi')));
  assert.equal(dialog.open, true);
});

test('the rules of the shop are written in the window', () => {
  const words = mount(product).texts().join(' ');
  for (const part of ['En çok 2 beden', '20 dakika', '149 TL']) assert.ok(words.includes(part), part);
  assert.ok(!mount({ ...product, fee: '' }).texts().join(' ').includes('bekleme bedeli'));
});

test('cheap products and products without sizes show no button', () => {
  assert.equal(mount({ ...product, 'min-price': '5000' }).host.hidden, true);
  assert.equal(mount({ ...product, sizes: '' }).host.hidden, true);
  assert.equal(mount({ ...product, 'min-price': '3450' }).host.hidden, false);
});

test('names of products are never read as markup', () => assert.ok(!/innerHTML|insertAdjacentHTML/.test(read('embed.js'))));

test('pages and maps point to the new address and old legal links still open', () => {
  for (const file of ['index.html', 'merchant.html', 'robots.txt', 'sitemap.xml']) assert.ok(!read(file).includes('kargo.11hopem.com'), file);
  const rules = [...read('_redirects').matchAll(/^(\/legal\/\S+) (\/legal\/\S+) 301$/gm)];
  assert.equal(rules.length, 8);
  for (const [, , target] of rules) assert.ok(existsSync(new URL(`..${target}.html`, import.meta.url)), target);
});
