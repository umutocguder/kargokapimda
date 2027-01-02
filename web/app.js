/**
 * Created by 11Hopem
 */
import { esc, say } from './brand.js';
import { money, startLanguage, t } from './src/i18n.js';
import { PRODUCTS, draw } from './src/products.js';
import { RULES, TryBagState } from './src/tryBagState.js';

const find = (id) => document.getElementById(id);
const product = (id) => PRODUCTS.find((item) => item.id === id);
const size = (item) => t(product(item.productId).unit, { size: item.size });
const clock = (seconds) => `${String(Math.floor(seconds / 60)).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`;

// The door in the hero.
const doorway = find('doorway');
let fits = '';
const drawDoor = () => {
  for (const button of doorway.querySelectorAll('[data-fit]')) button.setAttribute('aria-pressed', String(button.dataset.fit === fits));
  for (const piece of doorway.querySelectorAll('[data-hangs]')) piece.classList.toggle('gone', Boolean(fits) && piece.dataset.hangs !== fits);
  find('doorSays').textContent = fits ? t('doorSum', { kept: t('sizeCloth', { size: fits }), price: money(product('coat').price) }) : t('doorAsk');
};
find('leaf').addEventListener('click', (event) => {
  doorway.classList.add('open');
  event.currentTarget.inert = true;
  find('inside').inert = false;
  doorway.querySelector('[data-fit]').focus({ preventScroll: true });
});
doorway.addEventListener('click', (event) => {
  const button = event.target.closest('[data-fit]');
  if (button) { fits = button.dataset.fit; drawDoor(); }
});

// The sample trial: pick, way, door, done.
const pieces = find('pieces');
const status = find('status');
let bag = new TryBagState();
let stage = 'pick';
let express = false;
let slot = 1;
let bill = null;
let ticking = 0;
let leavesAt = 0;

const goods = () => `<ul class="goods">${PRODUCTS.map((item) => `<li>${draw(item.id)}<div><h3>${esc(t(item.id))}</h3><p>${money(item.price)}</p><div class="choices" role="group" aria-label="${esc(t('sizesOf', { name: t(item.id) }))}">${item.sizes.map((value) => `<button class="choice" type="button" data-product="${item.id}" data-size="${value}" aria-pressed="${bag.items.some((entry) => entry.id === `${item.id}-${value}`)}">${value}</button>`).join('')}</div><small class="hint">${t('limit', { count: item.limit })}</small></div></li>`).join('')}</ul>`;

const decision = (item) => {
  if (stage === 'way') return '';
  if (stage === 'done') return `<span class="tag ${item.decision === 'KEPT' ? 'good' : ''}">${t(item.decision === 'KEPT' ? 'kept' : 'returned')}</span>`;
  const button = (value, label) => `<button class="choice" type="button" data-item="${item.id}" data-decision="${value}" aria-pressed="${item.decision === value}">${t(label)}</button>`;
  return `<div class="choices" role="group" aria-label="${esc(`${t(item.productId)} ${size(item)}`)}">${button('KEPT', 'keep')}${button('RETURNED', 'giveBack')}</div>`;
};
const rail = () => `<ul class="rail">${bag.session.items.map((item) => `<li class="${item.decision === 'RETURNED' ? 'gone' : ''}">${draw(item.productId)}<strong>${esc(t(item.productId))}</strong><span>${size(item)}, ${money(item.price)}</span>${decision(item)}</li>`).join('')}</ul>`;

const figures = (list) => `<dl class="figures${list.length > 1 ? ' pair' : ''}">${list.map(([label, value]) => `<div><dt>${t(label)}</dt><dd>${value}</dd></div>`).join('')}</dl>`;
const STATUS = {
  pick: () => `<h3 tabindex="-1">${t('bagTitle')}</h3>${bag.items.length ? `<ul class="list">${bag.items.map((item) => `<li><div><strong>${esc(t(item.productId))}</strong><small>${size(item)}, ${money(item.price)}</small></div><button class="link" type="button" data-remove="${item.id}" aria-label="${esc(t('removeOf', { name: t(item.productId), size: size(item) }))}">${t('remove')}</button></li>`).join('')}</ul>` : `<p>${t('bagEmpty')}</p>`}
    ${figures([['hold', money(bag.hold(express))]])}<p class="hint">${t('holdHint')}</p>
    <label class="field">${t('slot')}<select name="slot">${[1, 2, 3, 4].map((at) => `<option value="${at}"${at === slot ? ' selected' : ''}>${t(`slot${at}`)}</option>`).join('')}</select></label>
    <label class="check"><input type="checkbox" name="express"${express ? ' checked' : ''}><span>${t('express', { fee: money(RULES.expressFee), minutes: RULES.expressMinutes })}</span></label>
    <button class="btn" type="button" data-go="call"${bag.items.length ? '' : ' disabled'}>${t('call')}</button>`,
  way: () => `<h3 tabindex="-1">${t('wayTitle')}</h3><p>${t(`slot${slot}`)}</p><p>${t('wayText')}</p><p class="code">4819</p><button class="btn" type="button" data-go="arrive">${t('arrived')}</button>`,
  door: () => {
    const live = bag.settle();
    return `<h3 tabindex="-1">${t('doorTitle')}</h3><p class="clock"><span>${t('timeLeft')}</span><strong id="clock" role="timer">${clock(bag.session.secondsLeft)}</strong></p>${figures([['toPay', money(live.charge)], ['toRelease', money(live.release)]])}${live.pending ? `<p class="hint">${t('pending', { count: live.pending })}</p>` : ''}<button class="btn" type="button" data-go="finish"${live.pending ? ' disabled' : ''}>${t('finish')}</button>`;
  },
  done: () => `<h3 tabindex="-1">${t('doneTitle')}</h3><p>${t('doneText')}</p>${figures([['paid', money(bill.charge)], ['released', money(bill.release)], ['hold', money(bill.hold)], ['fee', money(bill.fee)]])}<button class="btn" type="button" data-go="again">${t('again')}</button>`
};

function render() {
  drawDoor();
  pieces.innerHTML = stage === 'pick' ? goods() : rail();
  pieces.parentElement.dataset.at = stage;
  status.innerHTML = STATUS[stage]();
  for (const step of document.querySelectorAll('[data-stage]')) {
    if (step.dataset.stage === stage) step.setAttribute('aria-current', 'step'); else step.removeAttribute('aria-current');
  }
}
function tick() {
  bag.session.secondsLeft = Math.max(0, Math.round((leavesAt - Date.now()) / 1000));
  find('clock').textContent = clock(bag.session.secondsLeft);
  if (!bag.session.secondsLeft) { clearInterval(ticking); say(t('timeUp')); }
}
// Redrawing drops the focus, so give it back to the same button.
function keepFocus(button) {
  const names = Object.entries(button.dataset).map(([key, value]) => `[data-${key}="${CSS.escape(value)}"]`).join('');
  render();
  document.querySelector(`#try button${names}`)?.focus({ preventScroll: true });
}
function enter(next) {
  stage = next;
  clearInterval(ticking);
  if (stage === 'door') {
    leavesAt = Date.now() + bag.session.secondsLeft * 1000;
    ticking = setInterval(tick, 1000);
  }
  render();
  find('try').scrollIntoView();
  status.querySelector('h3').focus({ preventScroll: true });
}

pieces.addEventListener('click', (event) => {
  const button = event.target.closest('button');
  if (!button) return;
  const { product: id, size: value, item, decision: chosen } = button.dataset;
  if (item) bag.decide(item, chosen);
  else if (button.getAttribute('aria-pressed') === 'true') bag.removeItem(`${id}-${value}`);
  else try { bag.addItem(product(id), value); } catch (error) { say(t(error.message, { ...RULES, limit: product(id).limit })); return; }
  keepFocus(button);
});
status.addEventListener('change', (event) => {
  if (event.target.name === 'slot') slot = Number(event.target.value);
  if (event.target.name !== 'express') return;
  express = event.target.checked;
  render();
  status.querySelector('[name=express]').focus({ preventScroll: true });
});
status.addEventListener('click', (event) => {
  const button = event.target.closest('button');
  if (!button) return;
  if (button.dataset.remove) { bag.removeItem(button.dataset.remove); render(); status.querySelector('h3').focus({ preventScroll: true }); }
  if (button.dataset.go === 'call') { bag.startSession({ express }); enter('way'); }
  if (button.dataset.go === 'arrive') { bag.arrive(); enter('door'); }
  if (button.dataset.go === 'finish') { bill = bag.finish(); enter('done'); }
  if (button.dataset.go === 'again') { bag = new TryBagState(); express = false; enter('pick'); }
});

startLanguage(render);
