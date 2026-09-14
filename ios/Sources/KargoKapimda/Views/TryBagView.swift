/**
 * Created by 11hopem (11 Hopem Software Ltd. Şti.)
 * Copyright (c) 2026 11hopem. All rights reserved.
 * Licensed under 11 Hopem Software Proprietary License.
 */

import SwiftUI

public struct TryBagView: View {
    @EnvironmentObject private var sessionManager: DoorstepSessionManager
    @Environment(\.dismiss) private var dismiss
    @State private var showingSession = false

    public init() {}

    public var body: some View {
        NavigationStack {
            Group {
                if sessionManager.tryBag.isEmpty {
                    VStack(spacing: 12) {
                        Image(systemName: "bag.badge.questionmark")
                            .font(.system(size: 60))
                            .foregroundColor(.secondary)
                        Text("Deneme Sepetiniz Boş")
                            .font(.headline)
                        Text("Beğendiğiniz ürünlerin bedenlerini 'Kapında Dene' butonuyla ekleyebilirsiniz.")
                            .font(.caption)
                            .foregroundColor(.secondary)
                            .multilineTextAlignment(.center)
                            .padding(.horizontal)
                    }
                    .frame(maxWidth: .infinity, maxHeight: .infinity)
                } else {
                    List {
                        Section(header: Text("Kapıda Denenecek Parçalar (\(sessionManager.tryBag.count))")) {
                            ForEach(sessionManager.tryBag, id: \.id) { item in
                                HStack(spacing: 12) {
                                    RoundedRectangle(cornerRadius: 8)
                                        .fill(Color.secondary.opacity(0.1))
                                        .frame(width: 50, height: 60)
                                        .overlay(Image(systemName: "tshirt").foregroundColor(.secondary))

                                    VStack(alignment: .leading, spacing: 2) {
                                        Text(item.title)
                                            .font(.subheadline)
                                            .fontWeight(.bold)
                                        Text("\(item.size) • \(item.color)")
                                            .font(.caption)
                                            .foregroundColor(.secondary)
                                        Text("\(Int(item.price)) TL")
                                            .font(.caption)
                                            .fontWeight(.semibold)
                                            .foregroundColor(.orange)
                                    }

                                    Spacer()

                                    Button {
                                        sessionManager.removeFromTryBag(itemId: item.id)
                                    } label: {
                                        Image(systemName: "trash")
                                            .foregroundColor(Color.brandRose)
                                    }
                                    .buttonStyle(BorderlessButtonStyle())
                                }
                            }
                        }

                        Section(header: Text("Ön Provizyon Özeti")) {
                            HStack {
                                Text("Toplam Deneme Değeri")
                                Spacer()
                                Text("\(Int(sessionManager.totalBagPreAuth)) TL")
                                    .fontWeight(.bold)
                            }
                            Text("Şimdi para çekilmez; yalnızca provizyon blokesi konur. Kapıda aldıklarınız tahsil edilir, uymayanlar anında serbest kalır.")
                                .font(.caption2)
                                .foregroundColor(.secondary)
                        }
                    }
                }
            }
            .navigationTitle("Deneme Sepetim")
            .inlineTitleDisplayMode()
            .toolbar {
                ToolbarItem(placement: .cancellationAction) {
                    Button("Kapat") { dismiss() }
                }
            }
            .safeAreaInset(edge: .bottom) {
                if !sessionManager.tryBag.isEmpty {
                    Button {
                        sessionManager.startSession()
                        showingSession = true
                    } label: {
                        HStack {
                            Image(systemName: "bicycle")
                            Text("Kapıma Kurye Çağır")
                        }
                        .font(.headline)
                        .foregroundColor(.white)
                        .frame(maxWidth: .infinity)
                        .padding()
                        .background(Color.black)
                        .cornerRadius(14)
                    }
                    .padding()
                    .background(.ultraThinMaterial)
                }
            }
            .sheet(isPresented: $showingSession) {
                DoorstepSessionView()
            }
        }
    }
}
