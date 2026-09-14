/**
 * Created by 11hopem (11 Hopem Software Ltd. Şti.)
 * Copyright (c) 2026 11hopem. All rights reserved.
 * Licensed under 11 Hopem Software Proprietary License.
 */

import Foundation

public struct MockDataService: Sendable {
    public static let sampleProducts: [Product] = [
        Product(
            id: "prod-001",
            title: "Oversize Kaşmir Yün Kaban",
            brand: "Maison Blanc Studio",
            category: "Giyim",
            price: 3450,
            originalPrice: 4200,
            rating: 4.9,
            reviewCount: 342,
            isTryAtDoorEligible: true,
            maxTryQtyPerItem: 3,
            description: "%100 İtalyan kaşmir yün harmanı oversize kesim lüks kaban. Kapıda 2 veya 3 farklı bedeni isteyip aynada deneyebilirsiniz.",
            imageUrl: "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?auto=format&fit=crop&w=800&q=80",
            variants: [
                ProductVariant(id: "v-001-s", size: "S", color: "Camel", stock: 12),
                ProductVariant(id: "v-001-m", size: "M", color: "Camel", stock: 18),
                ProductVariant(id: "v-001-l", size: "L", color: "Camel", stock: 9)
            ]
        ),
        Product(
            id: "prod-002",
            title: "Hakiki Deri Chelsea Süet Bot",
            brand: "Veloce Milano",
            category: "Ayakkabı",
            price: 2490,
            originalPrice: 3100,
            rating: 4.8,
            reviewCount: 188,
            isTryAtDoorEligible: true,
            maxTryQtyPerItem: 2,
            description: "Vibram tabanlı el işçiliği hakiki süet İtalyan kalıp bot. Kalıp tereddüdünüz varsa 41 ve 42 numaralarını aynı anda kapınıza isteyin.",
            imageUrl: "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=800&q=80",
            variants: [
                ProductVariant(id: "v-002-40", size: "40", color: "Vizon", stock: 7),
                ProductVariant(id: "v-002-41", size: "41", color: "Vizon", stock: 14),
                ProductVariant(id: "v-002-42", size: "42", color: "Vizon", stock: 15)
            ]
        ),
        Product(
            id: "prod-003",
            title: "Kruvaze İtalyan Yün Takım Ceketi",
            brand: "Sartoria 11",
            category: "Giyim",
            price: 4890,
            originalPrice: 5800,
            rating: 5.0,
            reviewCount: 94,
            isTryAtDoorEligible: true,
            maxTryQtyPerItem: 2,
            description: "Klasik İtalyan terzilik işçiliği kruvaze ceket. Omuz ve kol oturuşunu kurye kapınızda beklerken rahatça aynada deneyin.",
            imageUrl: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=800&q=80",
            variants: [
                ProductVariant(id: "v-003-48", size: "48 (M)", color: "Gece Mavisi", stock: 6),
                ProductVariant(id: "v-003-50", size: "50 (L)", color: "Gece Mavisi", stock: 11)
            ]
        )
    ]

    public static let sampleCourier = Courier(
        id: "cour-01",
        name: "Ahmet Yılmaz",
        phone: "+90 (555) 301 22 11",
        vehicle: "Elektrikli Kargo Scooter",
        plate: "34 KK 7810",
        rating: 4.96,
        totalDeliveries: 1420
    )
}
