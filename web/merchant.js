/**
 * Created by 11Hopem
 */
import { say } from './brand.js';
import { language, money, startLanguage, t } from './src/i18n.js';
import { draw } from './src/products.js';
import { monthlyCost } from './src/returnCost.js';

const find = (id) => document.getElementById(id);
const cost = find('cost');
const rules = find('rules');
const sample = document.querySelector('eleven-doors');
const PRICE = 3450;

const read = (form) => Object.fromEntries(new FormData(form));

function drawCost() {
  const { today, withTrial, saved } = monthlyCost(read(cost));
  find('today').textContent = money(today);
  find('withTrial').textContent = money(withTrial);
  const key = Math.round(saved) === 0 ? 'costSame' : saved > 0 ? 'costSaved' : 'costLost';
  find('verdict').textContent = t(key, { amount: money(Math.abs(saved)) });
}

function embedCode({ max, minutes, minPrice, fee }) {
  const extra = `${Number(minPrice) > 0 ? ` min-price="${Number(minPrice)}"` : ''}${Number(fee) > 0 ? ` fee="${Number(fee)}"` : ''}`;
  return `<script src="https://11doors.11hopem.com/embed.js" defer></script>
<eleven-doors name="${t('coat')}" price="${PRICE}" sizes="S,M,L,XL" max="${Number(max)}" minutes="${Number(minutes)}"${extra}></eleven-doors>
<script>
  addEventListener('11doors:sizes', (event) => {
    event.preventDefault();
    addToCart(event.detail.name, event.detail.sizes);
  });
</script>`;
}

function drawSetup() {
  const chosen = read(rules);
  const set = { name: t('coat'), price: PRICE, sizes: 'S,M,L,XL', max: chosen.max, minutes: chosen.minutes, 'min-price': chosen.minPrice, fee: chosen.fee, lang: language() };
  for (const [name, value] of Object.entries(set)) sample.setAttribute(name, value);
  find('hiddenNote').hidden = !sample.hidden;
  find('code').textContent = embedCode(chosen);
}

function render() {
  find('sampleName').textContent = t('coat');
  find('samplePrice').textContent = money(PRICE);
  find('got').textContent = '';
  drawCost();
  drawSetup();
}

find('samplePicture').innerHTML = draw('coat');
cost.addEventListener('input', drawCost);
rules.addEventListener('input', drawSetup);
for (const form of [cost, rules]) form.addEventListener('submit', (event) => event.preventDefault());
addEventListener('11doors:sizes', (event) => {
  event.preventDefault();
  find('got').textContent = t('previewGot', { sizes: event.detail.sizes.join(', ') });
});
find('copy').addEventListener('click', async () => {
  try { await navigator.clipboard.writeText(find('code').textContent); say(t('copied')); } catch { say(t('copyFailed')); }
});
startLanguage(render);
