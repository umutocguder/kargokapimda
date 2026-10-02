<!-- Created by 11hopem (11 Hopem Software Ltd. Şti.) -->
# Kargo Kapımda — İş Günlüğü (Worklog & AI Context Handoff)

## [2026-09-22 10:18] - Vercel Canlı Üretim Dağıtımı ve GitHub Otomatik CI/CD Tamamlandı

### Görev ve Amaç
- Kullanıcının "vercelde yayınla" talimatı doğrultusunda Kargo Kapımda web platformu Vercel üretim ortamına canlıya alındı.

### Teknik Kararlar ve Dağıtım Detayları
- **Temiz Domain:** `https://kargokapimda.vercel.app` (Rastgele hash kullanılmadı).
- **Statik ve Çok Katmanlı Mimari Yapılandırması:**
  - `vercel.json` üzerinde `outputDirectory: "web"`, `cleanUrls: true` ve katı güvenlik başlıkları (`Content-Security-Policy`, `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Strict-Transport-Security`) tanımlandı.
  - `.vercelignore` oluşturularak iOS (`ios/`) ve backend yerel derleme dosyaları (`.build/`) dağıtım kapsamı dışına çıkarıldı (96.5 KB ultra hafif yükleme).
- **GitHub Otomatik CI/CD:**
  - Proje `umutocguder/kargokapimda` GitHub reposuna bağlandı; `origin main` dalına her push atıldığında Vercel otomatik derleme ve dağıtım yapacaktır.
- **Canlı Doğrulama:**
  - `https://kargokapimda.vercel.app` üzerinden HTTP/2 200 OK yanıtı, güvenlik başlıkları ve `/legal/kvkk`, `/legal/privacy`, `/legal/terms`, `/legal/distance-sales` sayfaları doğrulandı.

### Test Sonuçları
- `npm test`: **37/37 Passed, 0 Failures.**

---

## [2026-09-21 16:05] - Konuma ve Tarayıcıya Göre Otomatik TR/EN Dil Desteği (i18n) Eklendi

### Görev ve Amaç
- Kullanıcının "tr eng desteği getir sayfaya girdiği yere göre" talimatı doğrultusunda web vitrinine dinamik iki dilli (Türkçe / İngilizce) uluslararasılaştırma (i18n) motoru entegre edildi.

### Teknik Kararlar ve Mimari Değişiklikler
- **Otomatik Dil Tespiti (`web/src/i18n.js`):**
  - Kullanıcının `localStorage` tercihi (`kargokapimda_lang`), URL parametresi (`?lang=en`/`?lang=tr`), saat dilimi (`Intl.DateTimeFormat().resolvedOptions().timeZone` — Istanbul/Turkey) ve tarayıcı dili (`navigator.language`) üzerinden akıllı konum ve dil tespiti.
- **Kapsamlı Çeviri Sözlüğü:**
  - Tüm vitrin, duyuru barı, kategoriler, 4 temel değer sütunu, ürün bilgileri (başlık, açıklama, beden, renk), "Kapında Dene" modalı, deneme sepeti, kurye canlı takip ekranı, 15:00 prova sayacı, "✅ Aldım / ❌ İade" butonları, anlık mahsuplaşma özeti ve yasal altbilgi eksiksiz çevrildi.
- **Navbar Dil Değiştirici:**
  - Navigasyon barına anlık `🇹🇷 TR | 🇬🇧 EN` toggle bileşeni eklendi; tıklandığında sayfa yenilenmeden tüm metinler, ürünler ve sepet reaktif olarak seçilen dile çevrilir.
- **Test Kapsamı (`web/tests/i18n.test.js`):**
  - 10 yeni birim testi yazıldı ve doğrulandı. Toplam test sayısı 27'den 37'ye çıkarıldı.

### Etkilenen Dosyalar
- `web/src/i18n.js` (YENİ)
- `web/tests/i18n.test.js` (YENİ)
- `web/index.html` (DÜZENLENDİ)

### Test Sonuçları
- `npm test`: **37/37 Passed, 0 Failures.** (Backend: 19, Web: 14, iOS: 4)

---

## [2026-09-14 09:30] - Çok Katmanlı Mimari (Backend, Web Storefront, Native iOS) Uygulandı

### Görev ve Amaç
- Kullanıcının "Trendyol gibi bir e-ticaret sitesi ancak müşteriler almak istedikleri ürünleri kapısına kadar getirip deneyebiliyor... en güncel mimariyle en güncel kodlarla ios and web be şeklinde ayrı ayrı native şekilde güzelce yaz" talebi eksiksiz uygulandı.

### Teknik Kararlar ve Mimari Değişiklikler
1. **Backend (`backend/`):**
   - Node.js 26 (ESM) REST API.
   - Kapıda Deneme Seans Motoru (`TrySessionService`): Beden/ürün validasyonu, 5 parça üst sınırı, kart ön provizyonu (`PaymentService`), kurye atama ve 4 haneli kapı OTP kodu (`CourierService`).
   - Kapıda prova başlatma (`courierArrived` ile 15 dakikalık oturum zamanı).
   - Kapıda anlık mahsuplaşma (`settleSession`): Sadece onaylanan (kept) ürünlerin tahsilatı, kalan tutarın blokajının iptali/iadesi.
   - Node.js yerel test koşucusu (`node --test`) ile 19/19 test (%100 All Passed).

2. **Web Storefront (`web/`):**
   - Trendyol standartlarında responsive vitrin, kategori filtreleme, arama.
   - "⚡ Kapında Dene" çoklu beden seçim modalı (aynı üründen 2-3 beden seçebilme).
   - "Deneme Sepetim" (Try Bag) çekmecesi, teslimat zaman dilimi ve kurye çağırma.
   - Canlı Kapıda Deneme Simülatörü: Kurye yolda takibi, 15:00 geri sayım sayacı, parça bazında interaktif "✅ Aldım / ❌ İade" butonları, anlık finansal mahsuplaşma özeti ve dijital fiş makbuzu.
   - KVKK Aydınlatma Metni, Gizlilik Politikası, Kullanım Koşulları & Künye, Kapıda Deneme Mesafeli Satış Sözleşmesi.
   - Node.js yerel test koşucusu ile 4/4 test (%100 All Passed).

3. **iOS Native (`ios/`):**
   - Apple Swift 6 / SwiftUI MVVM mimarisi (`Package.swift` ve Xcode uyumlu).
   - Modeller: `Product`, `ProductVariant`, `TryBagItem`, `DoorstepSession`, `Courier`, `DoorstepSettlement`.
   - `DoorstepSessionManager`: Deneme sepeti yönetimi, ön provizyon hesabı, OTP doğrulama, kapıda karar verme ve mahsuplaşma.
   - Ekranlar: `CatalogView`, `ProductDetailView`, `TryBagView`, `DoorstepSessionView`.
   - `FittingSessionTests`: 4/4 test (%100 All Passed).

4. **Kök Yönetimi ve Otomasyon:**
   - Kök `package.json` üzerinden `npm test` komutuyla 27 testin tamamı (Backend, Web, iOS) ardışık olarak otomatik koşulur ve doğrulanır.
   - Tüm kod dosyalarında `Created by 11hopem (11 Hopem Software Ltd. Şti.)` imzası yer alır.

### Etkilenen Dosyalar
- `AGENTS.md`
- `CLAUDE.md`
- `README.md`
- `WORKLOG.md`
- `.gitignore`
- `package.json`
- `vercel.json`
- `backend/package.json`
- `backend/src/models/types.js`
- `backend/src/services/catalogService.js`
- `backend/src/services/paymentService.js`
- `backend/src/services/courierService.js`
- `backend/src/services/trySessionService.js`
- `backend/src/app.js`
- `backend/src/server.js`
- `backend/tests/*.test.js`
- `web/package.json`
- `web/index.html`
- `web/vercel.json`
- `web/src/tryBagState.js`
- `web/legal/*.html`
- `web/tests/tryBag.test.js`
- `ios/Package.swift`
- `ios/Sources/KargoKapimda/**/*.swift`
- `ios/Tests/KargoKapimdaTests/FittingSessionTests.swift`
- `/Users/umut/ai-context/projeler/kargokapimda.md`
- `/Users/umut/ai-context/01-projeler.md`

### Test Sonuçları
- `npm test`: **27/27 Passed, 0 Failures.**

### Sıradaki Adımlar
- GitHub üzerinde `umutocguder/kargokapimda` private reposu oluşturulup ilk commit pushlanabilir.
- Vercel üzerinde canlı web yayını (`kargokapimda.vercel.app`) devreye alınabilir.


---

## 2026-09-28 08:33 - Zorunlu Marka Kimliği ve Logo Standardı
- **Görev ve Amaç**: Kargo Kapımda platformuna özgün vektör logo (`web/logo.svg`, `assets/logo.svg`, `web/favicon.svg`) eklenmesi ve marka kimliği standardının sağlanması.
- **Doğrulama**: 14 adet otomatik test çalıştırıldı (All Passed).
- **Etkilenen Dosyalar**: `web/logo.svg`, `web/favicon.svg`, `assets/logo.svg`, `WORKLOG.md`.


---

## 2026-09-28 14:19 - Tarayıcı Faviconu ve Kapsamlı SEO Yapılandırması
- **Görev ve Amaç**: Chrome sekmesinde özgün Kargo Kapımda logosunun görüntülenmesi için `web/favicon.ico`, `web/og-image.png`, `web/robots.txt` ve `web/sitemap.xml` dosyaları oluşturuldu; `web/index.html` içine metadata icons, Open Graph, Twitter ve Schema.org WebSite JSON-LD entegre edildi.
- **Doğrulama**: 14 adet test çalıştırıldı (All Passed).
- **Etkilenen Dosyalar**: `web/favicon.ico`, `web/og-image.png`, `web/robots.txt`, `web/sitemap.xml`, `web/index.html`, `WORKLOG.md`.

---

## 2026-10-02 16:39 - Zorunlu Otomatik Backend Veri Yedekleme Standardı
- **Görev ve Amaç**: Sistemin kendi kendini yedeklemesi ilkesi doğrultusunda, Kargo Kapımda backend veri havuzu (ürün kataloğu, aktif deneme oturumları, kurye ve ödeme verileri) için otomatik SHA-256 kontrollü ve zaman damgalı snapshot yedekleme sistemi kuruldu.
- **Teknik Kararlar ve Mimarî**:
  1. `backend/src/services/backupService.js`: `createBackup()`, `verifyDataIntegrity()`, `restoreFromLatestBackup()` fonksiyonları kodlandı.
  2. `backend/src/app.js`: Sunucu başlatılırken ve `pretest` aşamasında otonom veri yedekleme bağlandı.
  3. `backend/scripts/backupBackend.js`: Standalone ve npm script hook'u olarak bağlandı.
  4. `backend/tests/backup.test.js`: Yedek oluşturma, bütünlük ve tam geri yükleme testleri yazıldı (Backend 20/20, Web 14/14, iOS 4/4 test %100 başarılı).
- **Doğrulama**: Toplam 38 test başarılı, `origin main`'e aktarıldı.

