/**
 * Created by 11hopem (11 Hopem Software Ltd. Şti.)
 * Copyright (c) 2026 11hopem. All rights reserved.
 * Licensed under 11 Hopem Software Proprietary License.
 */

import SwiftUI

public struct ProductDetailView: View {
    public let product: Product
    @EnvironmentObject private var sessionManager: DoorstepSessionManager
    @Environment(\.dismiss) private var dismiss
    @State private var selectedVariantIds: Set<String> = []

    public init(product: Product) {
        self.product = product
    }

    public var body: some View {
        NavigationStack {
            ScrollView {
                VStack(alignment: .leading, spacing: 16) {
                    ZStack {
                        RoundedRectangle(cornerRadius: 16)
                            .fill(Color.secondary.opacity(0.1))
                            .aspectRatio(1.1, contentMode: .fit)

                        Image(systemName: "photo.on.rectangle.angled")
                            .font(.system(size: 60))
                            .foregroundColor(.secondary.opacity(0.4))
                    }

                    VStack(alignment: .leading, spacing: 6) {
                        Text(product.brand.uppercased())
                            .font(.caption)
                            .fontWeight(.bold)
                            .foregroundColor(.orange)

                        Text(product.title)
                            .font(.title3)
                            .fontWeight(.bold)

                        HStack(spacing: 8) {
                            Text("\(Int(product.price)) TL")
                                .font(.title2)
                                .fontWeight(.black)

                            Text("\(Int(product.originalPrice)) TL")
                                .font(.subheadline)
                                .strikethrough()
                                .foregroundColor(.secondary)
                        }
                    }

                    HStack(spacing: 12) {
                        Image(systemName: "door.left.hand.open")
                            .font(.title2)
                            .foregroundColor(.orange)

                        VStack(alignment: .leading, spacing: 2) {
                            Text("Kapında Dene Hizmeti")
                                .font(.subheadline)
                                .fontWeight(.bold)
                            Text("Aynı anda en fazla \(product.maxTryQtyPerItem) farklı beden seçebilirsiniz. Kurye kapıda beklerken deneyip tam uyanı alırsınız.")
                                .font(.caption)
                                .foregroundColor(.secondary)
                        }
                    }
                    .padding()
                    .background(Color.orange.opacity(0.08))
                    .cornerRadius(12)

                    VStack(alignment: .leading, spacing: 8) {
                        Text("Kapıda Denemek İstediğiniz Bedenleri Seçin:")
                            .font(.subheadline)
                            .fontWeight(.bold)

                        ForEach(product.variants) { variant in
                            let isSelected = selectedVariantIds.contains(variant.id)
                            Button {
                                if isSelected {
                                    selectedVariantIds.remove(variant.id)
                                } else {
                                    if selectedVariantIds.count < product.maxTryQtyPerItem {
                                        selectedVariantIds.insert(variant.id)
                                    }
                                }
                            } label: {
                                HStack {
                                    Image(systemName: isSelected ? "checkmark.square.fill" : "square")
                                        .foregroundColor(isSelected ? .orange : .secondary)

                                    Text("\(variant.size) (\(variant.color))")
                                        .font(.subheadline)
                                        .fontWeight(.semibold)
                                        .foregroundColor(.primary)

                                    Spacer()

                                    Text("Stokta (\(variant.stock))")
                                        .font(.caption)
                                        .foregroundColor(.secondary)
                                }
                                .padding()
                                .background(isSelected ? Color.orange.opacity(0.06) : Color.secondary.opacity(0.05))
                                .cornerRadius(10)
                                .overlay(
                                    RoundedRectangle(cornerRadius: 10)
                                        .stroke(isSelected ? Color.orange : Color.clear, lineWidth: 1.5)
                                )
                            }
                            .buttonStyle(PlainButtonStyle())
                        }
                    }

                    Text(product.description)
                        .font(.caption)
                        .foregroundColor(.secondary)
                        .lineSpacing(4)
                }
                .padding()
            }
            .safeAreaInset(edge: .bottom) {
                Button {
                    for vId in selectedVariantIds {
                        if let variant = product.variants.first(where: { $0.id == vId }) {
                            sessionManager.addToTryBag(product: product, variant: variant)
                        }
                    }
                    dismiss()
                } label: {
                    HStack {
                        Image(systemName: "bolt.fill")
                        Text(selectedVariantIds.isEmpty ? "Lütfen Beden Seçiniz" : "\(selectedVariantIds.count) Bedeni Deneme Sepetime Ekle")
                    }
                    .font(.headline)
                    .foregroundColor(.white)
                    .frame(maxWidth: .infinity)
                    .padding()
                    .background(selectedVariantIds.isEmpty ? Color.secondary.opacity(0.4) : Color.orange)
                    .cornerRadius(14)
                }
                .disabled(selectedVariantIds.isEmpty)
                .padding()
                .background(.ultraThinMaterial)
            }
            .navigationTitle("Ürün Detayı")
            .inlineTitleDisplayMode()
            .toolbar {
                ToolbarItem(placement: .cancellationAction) {
                    Button("Kapat") { dismiss() }
                }
            }
        }
    }
}
