/**
 * Created by 11hopem (11 Hopem Software Ltd. Şti.)
 * Copyright (c) 2026 11hopem. All rights reserved.
 * Licensed under 11 Hopem Software Proprietary License.
 */

import SwiftUI

public struct CatalogView: View {
    @StateObject private var viewModel = CatalogViewModel()
    @EnvironmentObject private var sessionManager: DoorstepSessionManager
    @State private var showingBag = false
    @State private var selectedProduct: Product?

    public init() {}

    public var body: some View {
        NavigationStack {
            VStack(spacing: 0) {
                VStack(spacing: 4) {
                    HStack {
                        VStack(alignment: .leading, spacing: 2) {
                            Text("Kargo Kapımda")
                                .font(.system(size: 22, weight: .black))
                                .foregroundColor(.primary)
                            Text("Kapında Dene, Beğendiğini Al")
                                .font(.caption)
                                .foregroundColor(.orange)
                                .fontWeight(.semibold)
                        }
                        Spacer()
                        Button {
                            showingBag = true
                        } label: {
                            ZStack(alignment: .topTrailing) {
                                Image(systemName: "bag.fill")
                                    .font(.title3)
                                    .foregroundColor(.primary)
                                    .padding(8)
                                    .background(Color.secondary.opacity(0.1))
                                    .clipShape(Circle())

                                if !sessionManager.tryBag.isEmpty {
                                    Text("\(sessionManager.tryBag.count)")
                                        .font(.system(size: 10, weight: .bold))
                                        .foregroundColor(.white)
                                        .padding(4)
                                        .background(Color.orange)
                                        .clipShape(Circle())
                                        .offset(x: 4, y: -4)
                                }
                            }
                        }
                    }
                    .padding(.horizontal)
                    .padding(.top, 8)

                    HStack {
                        Image(systemName: "magnifyingglass")
                            .foregroundColor(.secondary)
                        TextField("Ürün, kaban veya ayakkabı ara...", text: $viewModel.searchQuery)
                            .font(.subheadline)
                    }
                    .padding(10)
                    .background(Color.secondary.opacity(0.08))
                    .cornerRadius(12)
                    .padding(.horizontal)
                    .padding(.top, 4)

                    ScrollView(.horizontal, showsIndicators: false) {
                        HStack(spacing: 8) {
                            ForEach(viewModel.categories, id: \.self) { cat in
                                Button {
                                    viewModel.selectedCategory = cat
                                } label: {
                                    Text(cat)
                                        .font(.caption)
                                        .fontWeight(.semibold)
                                        .padding(.horizontal, 14)
                                        .padding(.vertical, 7)
                                        .background(viewModel.selectedCategory == cat ? Color.orange : Color.secondary.opacity(0.1))
                                        .foregroundColor(viewModel.selectedCategory == cat ? .white : .primary)
                                        .clipShape(Capsule())
                                }
                            }
                        }
                        .padding(.horizontal)
                        .padding(.vertical, 8)
                    }
                }
                .background(.background)

                Divider()

                ScrollView {
                    LazyVGrid(columns: [GridItem(.flexible(), spacing: 12), GridItem(.flexible(), spacing: 12)], spacing: 16) {
                        ForEach(viewModel.filteredProducts) { product in
                            Button {
                                selectedProduct = product
                            } label: {
                                ProductGridCard(product: product)
                            }
                            .buttonStyle(PlainButtonStyle())
                        }
                    }
                    .padding(12)
                }
            }
            .sheet(item: $selectedProduct) { product in
                ProductDetailView(product: product)
            }
            .sheet(isPresented: $showingBag) {
                TryBagView()
            }
        }
    }
}

struct ProductGridCard: View {
    let product: Product

    var body: some View {
        VStack(alignment: .leading, spacing: 6) {
            ZStack(alignment: .topLeading) {
                Color.secondary.opacity(0.08)
                    .aspectRatio(0.85, contentMode: .fit)
                    .cornerRadius(14)
                    .overlay(
                        Image(systemName: "tshirt")
                            .font(.system(size: 40))
                            .foregroundColor(.secondary.opacity(0.3))
                    )

                Text("⚡ Kapında Dene")
                    .font(.system(size: 9, weight: .bold))
                    .foregroundColor(.white)
                    .padding(.horizontal, 8)
                    .padding(.vertical, 4)
                    .background(Color.orange)
                    .cornerRadius(8)
                    .padding(8)
            }

            Text(product.brand.uppercased())
                .font(.system(size: 10, weight: .bold))
                .foregroundColor(.secondary)

            Text(product.title)
                .font(.subheadline)
                .fontWeight(.semibold)
                .lineLimit(1)
                .foregroundColor(.primary)

            HStack(alignment: .firstTextBaseline, spacing: 4) {
                Text("\(Int(product.price)) TL")
                    .font(.subheadline)
                    .fontWeight(.bold)
                    .foregroundColor(.primary)

                Text("\(Int(product.originalPrice)) TL")
                    .font(.caption2)
                    .strikethrough()
                    .foregroundColor(.secondary)
            }
        }
    }
}
