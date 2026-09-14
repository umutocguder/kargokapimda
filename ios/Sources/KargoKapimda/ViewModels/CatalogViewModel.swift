/**
 * Created by 11hopem (11 Hopem Software Ltd. Şti.)
 * Copyright (c) 2026 11hopem. All rights reserved.
 * Licensed under 11 Hopem Software Proprietary License.
 */

import Foundation
import Combine

@MainActor
public final class CatalogViewModel: ObservableObject {
    @Published public private(set) var products: [Product] = []
    @Published public var selectedCategory: String = "Tümü"
    @Published public var searchQuery: String = ""

    public let categories = ["Tümü", "Giyim", "Ayakkabı"]

    public init(products: [Product] = MockDataService.sampleProducts) {
        self.products = products
    }

    public var filteredProducts: [Product] {
        var list = products

        if selectedCategory != "Tümü" {
            list = list.filter { $0.category.localizedCaseInsensitiveCompare(selectedCategory) == .orderedSame }
        }

        if !searchQuery.trimmingCharacters(in: .whitespacesAndNewlines).isEmpty {
            let q = searchQuery.lowercased()
            list = list.filter {
                $0.title.lowercased().contains(q) ||
                $0.brand.lowercased().contains(q) ||
                $0.description.lowercased().contains(q)
            }
        }

        return list
    }
}
