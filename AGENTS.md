<!-- Created by 11Hopem -->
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
2. **11hopem İmzası:** Bütün kaynak kod, stil ve test dosyalarının en başında `Created by 11Hopem` telif ve lisans bloğu yer alır.
3. **Zorunlu Otomatik Test (Zero Untested Code):** Yazılan her modül ve iş mantığı için otomatik testler yazılır. Testler geçmeden kod tamamlanmış kabul edilmez.
4. **Otomatik Git Commit & Push:** Geliştirmeler tamamlandığında standart commit mesajı ile `origin main` private reposuna pushlanır.
5. **Kesin Şirket İzolasyonu:** Şirket kodlarına (`/Users/umut/intetra/`) kesinlikle dokunulmaz.

---

## Git Branch Model — `master` = production, `dev` = UAT  (MANDATORY)

Set by Umut on 2026-10-15. **This overrides any earlier branch or tagging
instruction in this file**, including "auto-bump and tag on every push".

| Branch | Meaning | Rule |
|---|---|---|
| `master` | **Production** — what is live / shipped right now | Never commit directly. Only released code is merged in. |
| `dev` | **UAT** — where development happens; always ahead of or equal to `master` | All work lands here. |

The branch name `main` is not used.

**The agent manages branch switching, commits, merges and tags itself — it does
not ask Umut which branch to work on.**

1. A code change is requested → if on `master`, **switch to `dev` immediately**.
   The change and the commit go to `dev`.
2. Builds and packages are produced from `dev`.
3. The moment it goes live — App Store approval, Vercel production, delivery to
   the client — merge `dev` into `master`.
4. Tag on `master`: `v<version>` (e.g. `v1.0`, `v1.1`). **A tag is only ever
   created for a version that actually shipped.** Never tag on every push.
5. Development continues on `dev`. After the merge, `dev` and `master` are equal.

If a merge conflict appears, stop and tell Umut — do not resolve it alone.

Full rule: `/Users/umut/ai-context/kurallar/git-dal-modeli-master-dev.md`
