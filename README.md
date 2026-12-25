<!-- Created by 11Hopem -->
# Kargo Kapımda — "Kapında Dene" E-Ticaret Ekosistemi

> Trendyol konseptinde, müşterilerin beğendikleri ürünleri (farklı beden ve renkleriyle) kapılarına kadar getirtip, kurye beklerken deneyerek sadece beğendiklerini anında satın alabildikleri, uymayanları kapıda kuryeye geri teslim ettikleri yeni nesil e-ticaret platformu.

- **Canlı Web Vitrini:** [https://kargo.11hopem.com](https://kargo.11hopem.com) (Vercel Otomatik CI/CD)
- **GitHub Uzak Depo:** `https://github.com/umutocguder/kargokapimda` (Private)

---

## 🚀 Katmanlar ve Proje Yapısı

Proje 3 ana katmandan oluşmaktadır:

```
kargokapimda/
├── backend/          # Node.js & TypeScript REST Core API, Seans Motoru, Ödeme ve Kurye Yönetimi
├── web/              # Responsive Web Vitrini, "Kapında Dene" Çoklu Beden Seçici, Canlı Deneme Oturumu
└── ios/              # Native Swift & SwiftUI iOS Uygulaması, MVVM, Canlı Kurye & Deneme Takibi
```

---

## 🛠️ Kurulum ve Çalıştırma

### 1. Backend
```bash
cd backend
npm install
npm test       # Testleri koştur
npm start      # API sunucusunu başlat
```

### 2. Web Storefront
```bash
cd web
npm install
npm test       # Web mantık testlerini koştur
npm start      # Web arayüzünü yerelde aç (veya Vercel dağıtımı)
```

### 3. iOS Uygulaması
- `ios/KargoKapimda.xcodeproj` veya Swift dosyalarını Xcode ile açınız.
- `Cmd + R` ile simülatörde çalıştırınız.

---

## 🔒 Kalite ve Lisans

- **Mühendislik:** [11Hopem](https://11hopem.com)
- **Telif Hakkı:** Copyright (c) 2026 11hopem. All rights reserved.

<a href="https://11hopem.com"><picture><source media="(prefers-color-scheme: dark)" srcset="web/assets/11hopem-on-dark.svg"><img src="web/assets/11hopem-on-light.svg" alt="Created by 11Hopem" width="194"></picture></a>
