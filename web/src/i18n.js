/**
 * Created by 11Hopem
 * Copyright (c) 2026 11Hopem. All rights reserved.
 * Licensed under 11Hopem Proprietary License.
 */

export const TEXTS = {
  tr: {
    pageTitle: '11Doors: kıyafeti kapında dene, beğendiğini al',
    shopPageTitle: 'Mağazalar için kapıda deneme | 11Doors',
    skip: 'İçeriğe geç', sections: 'Bölümler', menu: 'Menü', language: 'Dil',
    navTry: 'Denemeyi gör', navHow: 'Kapıda ne olur?', navShops: 'Mağazalar için', navQuestions: 'Sorular',
    navHome: 'Örnek deneme', navCost: 'Hesap', navSetup: 'Kurulum', navLinks: 'Nasıl bağlanır?',

    heroTitle: 'Kapında dene, beğendiğini al',
    heroText: 'Arada kaldığın iki bedeni birden iste. Kurye kapıda beklerken aynada dene; uyanı al, ötekini geri ver.',
    heroGo: 'Denemeyi başlat', heroShops: 'Mağazana kur',
    doorOpen: 'Kapıyı aç', doorWaiting: 'Kurye kapıda', doorAsk: 'Hangisi uydu? Ötekini geri ver.', doorFits: 'uydu',
    doorSum: '{kept} sende kalıyor: {price}. Geri verdiğin için ödeme yok.',
    storyFirst: 'İlk 1 sensin.', storySecond: 'İkincisi aralanan kapıdır.',

    tryTitle: 'Bir denemeyi baştan sona gör',
    tryLead: 'Burası örnek bir mağaza: sipariş oluşmaz, para çekilmez. Kurallar da örnek, gerçeğini mağaza koyar.',
    stages: 'Denemenin adımları', stagePick: 'Beden seç', stageWay: 'Kurye yolda', stageDoor: 'Kapıda dene', stageDone: 'Hesap',
    coat: 'Uzun yün kaban', boot: 'Süet bot', jacket: 'Kruvaze ceket', dress: 'Saten elbise', sneaker: 'Spor ayakkabı',
    sizeCloth: '{size} beden', sizeShoe: '{size} numara', sizesOf: '{name}, denenecek bedenler', limit: 'En çok {count} beden',
    bagTitle: 'Deneme çantan', bagEmpty: 'Arada kaldığın bedenlere dokun, buraya gelsin.', remove: 'Çıkar', removeOf: '{name} {size}, çıkar',
    hold: 'Kartta ayrılan tutar', holdHint: 'Çekilmez, yalnız ayrılır. Geri verdiğinin payı kapıda çözülür.',
    slot: 'Ne zaman gelsin?', slot1: 'Yarım saat içinde', slot2: 'Bugün 14.00 ile 16.00 arası', slot3: 'Bugün 18.00 ile 20.00 arası', slot4: 'Yarın 10.00 ile 12.00 arası',
    express: 'Ekspres kurye: {fee} ek bedel, kapıda {minutes} dakika bekler',
    call: 'Kuryeyi çağır',
    wayTitle: 'Kurye yolda', wayText: 'Parçaların askıda geliyor. Kuryeye kapıda söyleyeceğin kod:', arrived: 'Kurye geldi say',
    doorTitle: 'Kurye kapıda bekliyor', timeLeft: 'Kalan süre', keep: 'Alıyorum', giveBack: 'Geri ver',
    toPay: 'Ödeyeceğin', toRelease: 'Çözülecek tutar', pending: 'Karar bekleyen parça: {count}', finish: 'Kuryeyi uğurla', timeUp: 'Süre doldu. Kararını ver, kurye gitsin.',
    doneTitle: 'Deneme bitti', doneText: 'Gerçek mağazada yalnız aldıklarının bedeli çekilir, ayrılan tutarın kalanı çözülür.',
    paid: 'Çekilen', released: 'Çözülen', fee: 'Ek bedel', again: 'Baştan dene', kept: 'Sende kaldı', returned: 'Geri döndü',
    errorTwice: 'Bu beden çantanda var.', errorBagFull: 'Çantaya en çok {bagLimit} parça sığar.', errorProductFull: 'Bu üründen en çok {limit} beden isteyebilirsin.',

    howTitle: 'Kapıda ne olur?',
    how1: 'Bedenler birlikte gelir', how1Text: 'Arada kaldığın iki ya da üç bedeni birden istersin. Tek kargo, tek kapı.',
    how2: 'Kurye bekler', how2Text: 'Örnek mağazada 15 dakika, ekspreste 30. Giyersin, yürürsün, aynaya bakarsın.',
    how3: 'Yalnız aldığını ödersin', how3Text: 'Tutar kartta ayrılır ama çekilmez. Geri verdiğin parçanın payı kapıda çözülür.',
    how4: 'Hiçbiri olmadıysa', how4Text: 'Hepsini geri verirsin. Mağaza bir bekleme bedeli koyabilir: burada 149 TL, tek parça bile alırsan sıfır.',

    questionsTitle: 'Bilmen gerekenler',
    question1: 'Buradan gerçek sipariş verir miyim?', answer1: 'Hayır. Mağaza, fiyatlar ve kurye örnektir. Seçtiklerin yalnız bu sayfada kalır.',
    question2: 'Mağazam var, nasıl kurarım?', answer2: 'Ürün sayfana birkaç satır kod eklersin. Kodu, kuralları ve maliyet hesabını mağazalar sayfasında bulursun.',
    question3: 'Kuryeyi kim gönderir?', answer3: 'Mağazanın kendi kuryesi ya da anlaştığı firma. 11Doors kurye çalıştırmaz.',
    question4: 'Ödeme nereden geçer?', answer4: 'Mağazanın ödeme kuruluşundan. 11Doors para almaz ve tutmaz.',
    closingTitle: 'Beden tablosuna değil, aynaya bak',

    shopTitle: 'İade kargoya binmeden kapıda bitsin',
    shopText: 'Müşterin arada kaldığı bedenleri birlikte ister, kapıda dener, uymayanı kuryeye geri verir. Sana ne kazandıracağını kendi sayılarınla hesapla.',
    shopGo: 'Düğmeni hazırla', shopWrite: 'WhatsApp\'tan yaz',
    costTitle: 'İade sana ayda kaça mal oluyor?', costHint: 'Örnek sayılar duruyor, kendininkileri yaz.',
    orders: 'Aylık sipariş', returnRate: 'İade oranı (%)', returnCost: 'Bir iadenin kargosu (TL)', trialShare: 'Kapıda deneyen (%)', waitCost: 'Kuryenin bekleme bedeli (TL)',
    costToday: 'Bugün', costTrial: 'Kapıda deneme ile', costSaved: 'Bu sayılarla ayda {amount} sende kalır.', costLost: 'Bu sayılarla kapıda deneme ayda {amount} daha pahalı. Bekleme bedelini hiçbir şey almayan müşteriden iste ya da sepet alt sınırı koy.', costSame: 'Bu sayılarla ikisi de aynı.',
    costRule: 'Hesap yalnız yazdığın sayıları kullanır. Kapıda geri verilen parça ayrıca kargoya binmez; karşılığında kurye bekler.',
    setupTitle: 'Kurallarını koy, kodunu kopyala', setupLead: 'Örnek kabanın altındaki düğme gerçek: kuralları değiştirdikçe o da değişir, kod da.',
    ruleMax: 'En çok kaç beden?', ruleMinutes: 'Kurye kaç dakika beklesin?', ruleMin: 'Ürün alt sınırı (TL)', ruleMinHint: 'Daha ucuz üründe düğme görünmez.', ruleFee: 'Hiçbiri alınmazsa bedel (TL)', ruleFeeHint: 'Boş bırakırsan müşteriden bedel istenmez.',
    previewTitle: 'Ürün sayfanda böyle durur', previewHidden: 'Ürün alt sınırın altında kaldı, düğme gizlendi.', previewGot: 'Mağazanın sayfasına gelen: {sizes}',
    codeTitle: 'Ürün sayfana ekleyeceğin kod', copy: 'Kodu kopyala', copied: 'Kod kopyalandı.', copyFailed: 'Kopyalanamadı. Kodu seçip kendin kopyala.',
    linksTitle: 'Mağazana nasıl bağlanır?',
    link1: 'Seçim sayfana gelir', link1Text: 'Müşteri bedenleri seçince sayfan bir olay alır. Koddaki addToCart yerine mağazanın kendi sepet işlevini yaz.',
    link2: 'Ödeme sende kalır', link2Text: 'Tutarı ayırma ve çekme senin ödeme kuruluşunun işidir. 11Doors para almaz.',
    link3: 'Kuryeyi sen seçersin', link3Text: 'Kendi kuryen ya da anlaştığın firma. Kapıda bekleme süresini onunla konuşman gerekir.',
    link4: 'Bugün hazır olan', link4Text: 'Düğme, beden seçimi ve kurallar çalışıyor. Sepete, ödemeye ve kuryeye bağlama her mağazada ayrı kurulur; bunun için bize yaz.',
    shopClosing: 'Mağazanı anlat, birlikte kuralım',

    footText: 'Kıyafeti kapıda deneyip yalnız beğendiğini alma.', family: 'Aynı aileden', otherProducts: 'Diğer ürünler', legal: 'Yasal', legalData: 'Kişisel veriler', legalPrivacy: 'Gizlilik ve çerezler', legalTerms: 'Kullanım koşulları', contact: 'İletişim (WhatsApp)'
  },
  en: {
    pageTitle: '11Doors: try clothes at your door, keep what fits',
    shopPageTitle: 'Try at the door for shops | 11Doors',
    skip: 'Skip to content', sections: 'Sections', menu: 'Menu', language: 'Language',
    navTry: 'See a trial', navHow: 'At the door', navShops: 'For shops', navQuestions: 'Questions',
    navHome: 'Sample trial', navCost: 'Costs', navSetup: 'Setup', navLinks: 'How it connects',

    heroTitle: 'Try it at your door, keep what fits',
    heroText: 'Order both sizes you hesitate between. Try them in your own mirror while the courier waits, keep the right one and hand the other back.',
    heroGo: 'Start the trial', heroShops: 'Add it to your shop',
    doorOpen: 'Open the door', doorWaiting: 'The courier is here', doorAsk: 'Which one fits? Hand the other back.', doorFits: 'fits',
    doorSum: '{kept} stays with you: {price}. Nothing to pay for the other.',
    storyFirst: 'The first 1 is you.', storySecond: 'The second is the door that opens.',

    tryTitle: 'See one trial from start to end',
    tryLead: 'This is a sample shop: no order is placed and no money is taken. The rules are samples too, a real shop sets its own.',
    stages: 'Steps of the trial', stagePick: 'Pick sizes', stageWay: 'On the way', stageDoor: 'Try at the door', stageDone: 'The bill',
    coat: 'Long wool coat', boot: 'Suede boot', jacket: 'Double-breasted jacket', dress: 'Satin dress', sneaker: 'Trainer',
    sizeCloth: 'Size {size}', sizeShoe: 'Size {size}', sizesOf: '{name}, sizes to try', limit: 'Up to {count} sizes',
    bagTitle: 'Your try-on bag', bagEmpty: 'Tap the sizes you hesitate between and they land here.', remove: 'Remove', removeOf: 'Remove {name} {size}',
    hold: 'Held on the card', holdHint: 'Held, not charged. The share of what you hand back is released at the door.',
    slot: 'When should it come?', slot1: 'Within half an hour', slot2: 'Today between 14:00 and 16:00', slot3: 'Today between 18:00 and 20:00', slot4: 'Tomorrow between 10:00 and 12:00',
    express: 'Express courier: {fee} extra, waits {minutes} minutes',
    call: 'Call the courier',
    wayTitle: 'The courier is on the way', wayText: 'Your pieces travel on hangers. The code you tell the courier at the door:', arrived: 'Say the courier is here',
    doorTitle: 'The courier is waiting', timeLeft: 'Time left', keep: 'I keep it', giveBack: 'Hand back',
    toPay: 'You pay', toRelease: 'Will be released', pending: 'Still to decide: {count}', finish: 'Send the courier off', timeUp: 'Time is up. Decide now so the courier can go.',
    doneTitle: 'The trial is over', doneText: 'A real shop charges only what you keep and releases the rest of the amount it held.',
    paid: 'Charged', released: 'Released', fee: 'Extra fee', again: 'Start again', kept: 'Stays with you', returned: 'Went back',
    errorTwice: 'This size is already in your bag.', errorBagFull: 'The bag holds up to {bagLimit} pieces.', errorProductFull: 'You can ask for up to {limit} sizes of this piece.',

    howTitle: 'What happens at the door?',
    how1: 'The sizes come together', how1Text: 'You ask for the two or three sizes you hesitate between. One delivery, one door.',
    how2: 'The courier waits', how2Text: '15 minutes in the sample shop, 30 with express. Put it on, walk, look in the mirror.',
    how3: 'You pay for what you keep', how3Text: 'The amount is held on your card, not charged. The share of what you hand back is released at the door.',
    how4: 'If nothing fits', how4Text: 'You hand everything back. A shop may set a waiting fee: here it is 149 TL, and zero if you keep even one piece.',

    questionsTitle: 'Good to know',
    question1: 'Do I place a real order here?', answer1: 'No. The shop, the prices and the courier are samples. What you pick stays on this page.',
    question2: 'I have a shop. How do I add it?', answer2: 'You put a few lines of code on your product page. The code, the rules and a cost calculator are on the page for shops.',
    question3: 'Who sends the courier?', answer3: 'The shop, with its own courier or the company it works with. 11Doors does not run couriers.',
    question4: 'Where does the payment go?', answer4: 'Through the payment provider of the shop. 11Doors takes and holds no money.',
    closingTitle: 'Trust the mirror, not the size chart',

    shopTitle: 'End the return at the door, before it ships',
    shopText: 'Customers ask for the sizes they hesitate between, try them at the door and hand back what does not fit. Work out what it is worth with your own numbers.',
    shopGo: 'Set up your button', shopWrite: 'Write on WhatsApp',
    costTitle: 'What do returns cost you a month?', costHint: 'These are sample numbers. Type your own.',
    orders: 'Orders a month', returnRate: 'Return rate (%)', returnCost: 'Shipping per return (TL)', trialShare: 'Orders tried at the door (%)', waitCost: 'Courier waiting cost (TL)',
    costToday: 'Today', costTrial: 'With try at the door', costSaved: 'With these numbers you keep {amount} a month.', costLost: 'With these numbers trying at the door costs {amount} more a month. Charge the wait to customers who keep nothing, or set a minimum price.', costSame: 'With these numbers both cost the same.',
    costRule: 'Only the numbers you type are used. A piece handed back at the door is not shipped again; in exchange the courier waits.',
    setupTitle: 'Set your rules, copy your code', setupLead: 'The button under the sample coat is the real one: it changes with your rules, and so does the code.',
    ruleMax: 'How many sizes at most?', ruleMinutes: 'How many minutes should the courier wait?', ruleMin: 'Minimum product price (TL)', ruleMinHint: 'The button hides on cheaper products.', ruleFee: 'Fee if nothing is kept (TL)', ruleFeeHint: 'Leave it empty and customers are charged no fee.',
    previewTitle: 'This is how it sits on your product page', previewHidden: 'The product is below your minimum price, so the button is hidden.', previewGot: 'What the shop page received: {sizes}',
    codeTitle: 'The code for your product page', copy: 'Copy the code', copied: 'Code copied.', copyFailed: 'Copying is blocked here. Select the code and copy it yourself.',
    linksTitle: 'How does it connect to your shop?',
    link1: 'The choice arrives on your page', link1Text: 'When a customer picks sizes, your page receives an event. Replace addToCart in the code with your own cart function.',
    link2: 'Payment stays with you', link2Text: 'Holding and charging the amount is the job of your payment provider. 11Doors takes no money.',
    link3: 'You choose the courier', link3Text: 'Your own courier or the company you work with. Agree on the waiting time with them first.',
    link4: 'What is ready today', link4Text: 'The button, the size picker and the rules work. Connecting cart, payment and courier is set up per shop; write to us for that.',
    shopClosing: 'Tell us about your shop and we will set it up together',

    footText: 'Try clothes at the door and buy only what fits.', family: 'Same family', otherProducts: 'Other products', legal: 'Legal', legalData: 'Personal data', legalPrivacy: 'Privacy and cookies', legalTerms: 'Terms of use', contact: 'Contact (WhatsApp)'
  }
};

// A saved choice wins, then ?lang=, then the time zone, then the browser.
export function detectLanguage({ savedLang, searchParams, navLang, timezone } = {}) {
  if (savedLang === 'tr' || savedLang === 'en') return savedLang;
  const asked = searchParams?.get('lang')?.toLowerCase();
  if (asked === 'tr' || asked === 'en') return asked;
  if (/istanbul|turkey/i.test(timezone ?? '')) return 'tr';
  return !navLang || navLang.toLowerCase().startsWith('tr') ? 'tr' : 'en';
}

const KEY = 'kargokapimda_lang';
let lang = 'tr';
export const language = () => lang;
export const t = (key, values = {}) => TEXTS[lang][key].replace(/\{(\w+)\}/g, (all, name) => values[name] ?? all);
export const money = (amount) => `${Math.round(amount).toLocaleString(lang === 'tr' ? 'tr-TR' : 'en-GB')} TL`;

export function speak(next, render) {
  lang = next;
  document.documentElement.lang = lang;
  document.title = t(document.body.dataset.title);
  for (const element of document.querySelectorAll('[data-t]')) element.textContent = t(element.dataset.t);
  for (const element of document.querySelectorAll('[data-t-label]')) element.setAttribute('aria-label', t(element.dataset.tLabel));
  for (const button of document.querySelectorAll('.lang button')) button.setAttribute('aria-pressed', String(button.dataset.lang === lang));
  render();
}

export function startLanguage(render) {
  const read = () => { try { return localStorage.getItem(KEY); } catch { return null; } };
  for (const button of document.querySelectorAll('.lang button')) {
    button.addEventListener('click', () => {
      try { localStorage.setItem(KEY, button.dataset.lang); } catch { /* the choice lasts until the page closes */ }
      speak(button.dataset.lang, render);
    });
  }
  speak(detectLanguage({ savedLang: read(), searchParams: new URLSearchParams(location.search), navLang: navigator.language, timezone: Intl.DateTimeFormat().resolvedOptions().timeZone }), render);
}
