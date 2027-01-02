<!-- Created by 11Hopem -->
# 11Doors

Kıyafeti kapıda deneyip yalnız beğendiğini alma. Müşteri arada kaldığı bedenleri birlikte ister, kurye beklerken dener, uymayanı geri verir.

- **Site:** [11doors.11hopem.com](https://11doors.11hopem.com) (eski adres `kargo.11hopem.com` da açık)
- **Mağazalar için:** [11doors.11hopem.com/merchant](https://11doors.11hopem.com/merchant)

## Bugün çalışan

| Parça | Durum |
|---|---|
| Örnek deneme (ana sayfa) | Beden seçimi, kapıda süre, al ya da geri ver, hesap. Gerçek sipariş ve ödeme yok. |
| Mağaza düğmesi (`web/embed.js`) | Ürün sayfasına eklenir, seçilen bedenleri mağazanın sayfasına verir. |
| Maliyet hesabı | Mağazanın kendi sayılarıyla iade ve kapıda deneme karşılaştırması. |
| `backend/` | Deneme oturumu, kurye, ön ödeme ve mağaza servisleri; yalnız yerelde ve testlerde çalışır. |
| `ios/` | SwiftUI uygulama taslağı, mağazada değil. |

Gerçek bir mağaza, kurye firması ve ödeme kuruluşu henüz bağlı değil.

## Mağaza düğmesi

```html
<script src="https://11doors.11hopem.com/embed.js" defer></script>
<eleven-doors name="Uzun yün kaban" price="3450" sizes="S,M,L" max="3" minutes="15"></eleven-doors>
<script>
  addEventListener('11doors:sizes', (event) => {
    event.preventDefault();
    addToCart(event.detail.name, event.detail.sizes);
  });
</script>
```

`min-price` ucuz üründe düğmeyi gizler, `fee` hiçbir şey alınmazsa istenecek bedeli yazar. Sayfa olayı `preventDefault()` ile karşılamazsa müşteri seçiminin gönderilmediğini görür.

## Çalıştırma

```bash
npm run test:web
npm run test:backend
npm run test:ios
npm run start:web
```

Cloudflare Pages `web/` klasörünü `master` dalından yayınlar. `web/brand.css`, `web/brand.js` ve `web/tests/brand.test.js` bütün 11 ürünlerinde aynıdır; `11hopem-software/design/brand` içinde değiştirilir. Sunucu kayıtları için `FIREBASE_API_KEY` ortam değişkeni gerekir, yoksa hiçbir şey gönderilmez.

## Lisanslar

Yazı tipi Archivo, SIL Open Font License ([web/fonts/LICENSE.txt](web/fonts/LICENSE.txt)). Çizimler 11Hopem'indir, stok fotoğraf yoktur.

Copyright (c) 2026–2027 11Hopem. Bütün hakları saklıdır.

<a href="https://11hopem.com"><picture><source media="(prefers-color-scheme: dark)" srcset="web/assets/11hopem-on-dark.svg"><img src="web/assets/11hopem-on-light.svg" alt="Created by 11Hopem" width="194"></picture></a>
