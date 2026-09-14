<!-- Created by 11hopem (11 Hopem Software Ltd. Şti.) -->
# Kargo Kapımda — Proje Mimarisi, Standartları ve Kuralları

Bu doküman **Kargo Kapımda** ("Kapında Dene / Try Before You Buy" E-Ticaret Ekosistemi) projesine ait teknik mimariyi, geliştirme standartlarını ve bağlayıcı kuralları belirler.

---

## 1. Proje Özeti ve Vizyonu
- **Proje Adı:** Kargo Kapımda (Kapında Dene E-Ticaret Ekosistemi)
- **Konsept:** Trendyol benzeri e-ticaret platformu; müşteriler almak istedikleri ürünleri (farklı beden, renk ve modelleri) kapılarına getirtip kurye beklerken denerler (15 dakikalık oturum). Sadece beğendiklerini anında satın alıp uymayanları kapıda kuryeye iade ederler.
- **Konum:** `/Users/umut/mycodespaces/kargokapimda`
- **Uzak Depo:** `https://github.com/umutocguder/kargokapimda` (Private)
- **Katmanlar:** 
  1. `backend/`: Node.js & TypeScript REST/WebSocket Core API, sipariş ve seans durum makinesi, ön provizyon ve anlık kapıda tahsilat motoru.
  2. `web/`: Next.js / React 19 ve Tailwind CSS ile responsive vitrin, çoklu beden seçimi ("Kapında Dene"), canlı deneme seansı paneli ve sepet.
  3. `ios/`: Native Swift & SwiftUI ile akıcı mobil alışveriş, canlı kurye takibi ve kapıda deneme süreci yönetimi.

---

## 2. Temel Teknolojik Yığın ve Mimari
- **Backend (`backend/`):** Node.js (ESM), TypeScript, Clean Architecture, REST API, Node.js Native Test Runner (`node --test`).
- **Web (`web/`):** Modern Responsive Web & Storefront, Tailwind CSS, Local Data & Session Engine, Node.js Native Test Runner.
- **iOS (`ios/`):** Swift 5.9+ / Swift 6, SwiftUI, MVVM Architecture, XCTest / Swift Testing.
- **İş Mantığı:** "Kapında Dene" State Machine (`REQUESTED` -> `DISPATCHED` -> `AT_DOOR` -> `FITTING_IN_PROGRESS` -> `SETTLING` -> `COMPLETED`).
- **Hukuki Belgeler:** KVKK Aydınlatma Metni, Gizlilik Politikası, Kapıda Deneme Hizmeti Mesafeli Satış Sözleşmesi.

---

## 3. Kodlama ve Kalite Standartları
1. **Kaynak Kod Dili (%100 İngilizce):** Değişkenler, fonksiyonlar, modeller, arayüzler, testler ve commit mesajları istisnasız İngilizce yazılır. Kullanıcı arayüzü ve etiketler Türkçe'dir.
2. **11hopem İmzası:** Bütün kaynak kod, stil ve test dosyalarının en başında `Created by 11hopem (11 Hopem Software Ltd. Şti.)` telif ve lisans bloğu yer alır.
3. **Zorunlu Otomatik Test (Zero Untested Code):** Yazılan her modül ve iş mantığı için otomatik testler yazılır. Testler geçmeden kod tamamlanmış kabul edilmez.
4. **Otomatik Git Commit & Push:** Geliştirmeler tamamlandığında standart commit mesajı ile `origin main` private reposuna pushlanır.
5. **Kesin Şirket İzolasyonu:** Şirket kodlarına (`/Users/umut/intetra/`) kesinlikle dokunulmaz.
