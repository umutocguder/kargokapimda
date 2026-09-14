/**
 * Created by 11hopem (11 Hopem Software Ltd. Şti.)
 * Copyright (c) 2026 11hopem. All rights reserved.
 * Licensed under 11 Hopem Software Proprietary License.
 */

export class CatalogService {
  constructor() {
    this.products = [
      {
        id: 'prod-001',
        title: 'Oversize Kaşmir Yün Kaban',
        brand: 'Maison Blanc Studio',
        category: 'Giyim',
        subCategory: 'Kaban & Mont',
        originalPrice: 4200,
        price: 3450,
        rating: 4.9,
        reviewCount: 342,
        isTryAtDoorEligible: true,
        maxTryQtyPerItem: 3,
        description: '%100 İtalyan kaşmir yün harmanı oversize kesim lüks kaban. Kapıda 2 veya 3 farklı bedeni isteyip üzerinizde deneyebilirsiniz.',
        images: [
          'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&w=800&q=80'
        ],
        variants: [
          { id: 'v-001-s', size: 'S', color: 'Camel', stock: 12 },
          { id: 'v-001-m', size: 'M', color: 'Camel', stock: 18 },
          { id: 'v-001-l', size: 'L', color: 'Camel', stock: 9 },
          { id: 'v-001-xl', size: 'XL', color: 'Camel', stock: 5 }
        ]
      },
      {
        id: 'prod-002',
        title: 'Hakiki Deri Chelsea Süet Bot',
        brand: 'Veloce Milano',
        category: 'Ayakkabı',
        subCategory: 'Bot & Çizme',
        originalPrice: 3100,
        price: 2490,
        rating: 4.8,
        reviewCount: 188,
        isTryAtDoorEligible: true,
        maxTryQtyPerItem: 2,
        description: 'Vibram tabanlı, el işçiliği hakiki süet İtalyan kalıp bot. Kalıp tereddüdünüz varsa 41 ve 42 numaralarını aynı anda kapınıza isteyin.',
        images: [
          'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1520639888713-7851133b1ed0?auto=format&fit=crop&w=800&q=80'
        ],
        variants: [
          { id: 'v-002-40', size: '40', color: 'Vizon', stock: 7 },
          { id: 'v-002-41', size: '41', color: 'Vizon', stock: 14 },
          { id: 'v-002-42', size: '42', color: 'Vizon', stock: 15 },
          { id: 'v-002-43', size: '43', color: 'Vizon', stock: 8 },
          { id: 'v-002-44', size: '44', color: 'Vizon', stock: 4 }
        ]
      },
      {
        id: 'prod-003',
        title: 'Kruvaze İtalyan Yün Takım Elbise Ceketi',
        brand: 'Sartoria 11',
        category: 'Giyim',
        subCategory: 'Ceket & Takım',
        originalPrice: 5800,
        price: 4890,
        rating: 5.0,
        reviewCount: 94,
        isTryAtDoorEligible: true,
        maxTryQtyPerItem: 2,
        description: 'Klasik İtalyan terzilik işçiliği kruvaze ceket. Omuz ve kol oturuşunu kurye kapınızda beklerken rahatça aynada deneyin.',
        images: [
          'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=800&q=80'
        ],
        variants: [
          { id: 'v-003-48', size: '48 (M)', color: 'Gece Mavisi', stock: 6 },
          { id: 'v-003-50', size: '50 (L)', color: 'Gece Mavisi', stock: 11 },
          { id: 'v-003-52', size: '52 (XL)', color: 'Gece Mavisi', stock: 8 }
        ]
      },
      {
        id: 'prod-004',
        title: 'İpek Saten Midi Kokteyl Elbisesi',
        brand: 'Atelier Aurelia',
        category: 'Giyim',
        subCategory: 'Elbise',
        originalPrice: 3600,
        price: 2890,
        rating: 4.9,
        reviewCount: 220,
        isTryAtDoorEligible: true,
        maxTryQtyPerItem: 3,
        description: 'Drapeli, vücudu zarifçe saran saf ipek saten elbise. Özel davetiniz öncesi 36 ve 38 bedenini kapıda deneyip tam uyanı seçin.',
        images: [
          'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=800&q=80'
        ],
        variants: [
          { id: 'v-004-36', size: '36 (S)', color: 'Zümrüt Yeşili', stock: 10 },
          { id: 'v-004-38', size: '38 (M)', color: 'Zümrüt Yeşili', stock: 12 },
          { id: 'v-004-40', size: '40 (L)', color: 'Zümrüt Yeşili', stock: 5 }
        ]
      },
      {
        id: 'prod-005',
        title: 'Retro Runner Süet Sneaker',
        brand: 'Aura Sportswear',
        category: 'Ayakkabı',
        subCategory: 'Sneaker',
        originalPrice: 2400,
        price: 1850,
        rating: 4.7,
        reviewCount: 412,
        isTryAtDoorEligible: true,
        maxTryQtyPerItem: 2,
        description: 'Ortopedik tabanlı hafif şehir koşu ayakkabısı. Hem tarz hem maksimum konfor. Kapıda yarım numara farkını hissedin.',
        images: [
          'https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&w=800&q=80'
        ],
        variants: [
          { id: 'v-005-39', size: '39', color: 'Kemik / Beyaz', stock: 15 },
          { id: 'v-005-40', size: '40', color: 'Kemik / Beyaz', stock: 20 },
          { id: 'v-005-41', size: '41', color: 'Kemik / Beyaz', stock: 22 },
          { id: 'v-005-42', size: '42', color: 'Kemik / Beyaz', stock: 18 }
        ]
      }
    ];
  }

  getAllProducts() {
    return this.products;
  }

  getProductById(id) {
    return this.products.find(p => p.id === id) || null;
  }

  getByCategory(category) {
    if (!category || category === 'Tümü') return this.products;
    return this.products.filter(p => p.category.toLowerCase() === category.toLowerCase());
  }

  search(query) {
    if (!query) return this.products;
    const q = query.toLowerCase().trim();
    return this.products.filter(p =>
      p.title.toLowerCase().includes(q) ||
      p.brand.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q)
    );
  }

  findVariant(productId, variantId) {
    const product = this.getProductById(productId);
    if (!product) return null;
    const variant = product.variants.find(v => v.id === variantId);
    return variant ? { product, variant } : null;
  }
}
