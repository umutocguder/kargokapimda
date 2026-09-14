/**
 * Created by 11hopem (11 Hopem Software Ltd. Şti.)
 * Copyright (c) 2026 11hopem. All rights reserved.
 * Licensed under 11 Hopem Software Proprietary License.
 */

import Foundation

public struct ProductVariant: Identifiable, Codable, Hashable, Sendable {
    public let id: String
    public let size: String
    public let color: String
    public let stock: Int

    public init(id: String, size: String, color: String, stock: Int) {
        self.id = id
        self.size = size
        self.color = color
        self.stock = stock
    }
}

public struct Product: Identifiable, Codable, Hashable, Sendable {
    public let id: String
    public let title: String
    public let brand: String
    public let category: String
    public let price: Double
    public let originalPrice: Double
    public let rating: Double
    public let reviewCount: Int
    public let isTryAtDoorEligible: Bool
    public let maxTryQtyPerItem: Int
    public let description: String
    public let imageUrl: String
    public let variants: [ProductVariant]

    public init(
        id: String,
        title: String,
        brand: String,
        category: String,
        price: Double,
        originalPrice: Double,
        rating: Double,
        reviewCount: Int,
        isTryAtDoorEligible: Bool = true,
        maxTryQtyPerItem: Int = 3,
        description: String,
        imageUrl: String,
        variants: [ProductVariant]
    ) {
        self.id = id
        self.title = title
        self.brand = brand
        self.category = category
        self.price = price
        self.originalPrice = originalPrice
        self.rating = rating
        self.reviewCount = reviewCount
        self.isTryAtDoorEligible = isTryAtDoorEligible
        self.maxTryQtyPerItem = maxTryQtyPerItem
        self.description = description
        self.imageUrl = imageUrl
        self.variants = variants
    }
}
