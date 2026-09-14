/**
 * Created by 11hopem (11 Hopem Software Ltd. Şti.)
 * Copyright (c) 2026 11hopem. All rights reserved.
 * Licensed under 11 Hopem Software Proprietary License.
 */

import SwiftUI

public struct DoorstepSessionView: View {
    @EnvironmentObject private var sessionManager: DoorstepSessionManager
    @Environment(\.dismiss) private var dismiss
    @State private var timeRemaining = 15 * 60
    @State private var timerActive = false
    @State private var showingReceipt = false

    public init() {}

    public var body: some View {
        NavigationStack {
            if let session = sessionManager.activeSession {
                ScrollView {
                    VStack(spacing: 20) {
                        VStack(spacing: 8) {
                            HStack {
                                VStack(alignment: .leading, spacing: 2) {
                                    Text(session.status == .dispatched ? "Kuryeniz Yolda" : (session.status == .fittingInProgress ? "Kurye Kapıda" : "Alışveriş Tamamlandı"))
                                        .font(.headline)
                                        .fontWeight(.black)

                                    Text(session.courier.name)
                                        .font(.caption)
                                        .foregroundColor(.secondary)
                                }

                                Spacer()

                                if session.status == .fittingInProgress {
                                    VStack(alignment: .trailing) {
                                        Text(formattedTime(timeRemaining))
                                            .font(.system(size: 24, weight: .black, design: .monospaced))
                                            .foregroundColor(Color.brandRose)
                                        Text("Kalan Prova Süresi")
                                            .font(.caption2)
                                            .foregroundColor(.secondary)
                                    }
                                }
                            }

                            Divider()

                            HStack {
                                Text("Doğrulama Kodu (OTP):")
                                    .font(.caption)
                                    .foregroundColor(.secondary)
                                Spacer()
                                Text(session.otpCode)
                                    .font(.caption)
                                    .fontWeight(.black)
                                    .padding(.horizontal, 8)
                                    .padding(.vertical, 3)
                                    .background(Color.orange.opacity(0.1))
                                    .cornerRadius(6)
                            }
                        }
                        .padding()
                        .background(Color.secondary.opacity(0.06))
                        .cornerRadius(16)

                        if session.status == .dispatched {
                            Button {
                                _ = sessionManager.courierArrived(otp: session.otpCode)
                                timerActive = true
                            } label: {
                                Text("Kurye Kapıya Geldi Olarak İşaretle (Simülasyon)")
                                    .font(.subheadline)
                                    .fontWeight(.bold)
                                    .foregroundColor(.white)
                                    .frame(maxWidth: .infinity)
                                    .padding()
                                    .background(Color.orange)
                                    .cornerRadius(12)
                            }
                        }

                        if session.status == .fittingInProgress {
                            VStack(alignment: .leading, spacing: 12) {
                                Text("Kapıda Parça Kararlarınız:")
                                    .font(.subheadline)
                                    .fontWeight(.bold)

                                ForEach(session.items, id: \.id) { item in
                                    HStack {
                                        VStack(alignment: .leading, spacing: 2) {
                                            Text(item.title)
                                                .font(.subheadline)
                                                .fontWeight(.bold)
                                            Text("\(item.size) • \(Int(item.price)) TL")
                                                .font(.caption)
                                                .foregroundColor(.secondary)
                                        }

                                        Spacer()

                                        HStack(spacing: 8) {
                                            Button {
                                                sessionManager.setItemDecision(itemId: item.id, decision: .kept)
                                            } label: {
                                                Text("Aldım")
                                                    .font(.caption)
                                                    .fontWeight(.bold)
                                                    .padding(.horizontal, 10)
                                                    .padding(.vertical, 6)
                                                    .background(item.decision == .kept ? Color.green : Color.secondary.opacity(0.1))
                                                    .foregroundColor(item.decision == .kept ? .white : .primary)
                                                    .cornerRadius(8)
                                            }

                                            Button {
                                                sessionManager.setItemDecision(itemId: item.id, decision: .returned)
                                            } label: {
                                                Text("İade")
                                                    .font(.caption)
                                                    .fontWeight(.bold)
                                                    .padding(.horizontal, 10)
                                                    .padding(.vertical, 6)
                                                    .background(item.decision == .returned ? Color.brandRose : Color.secondary.opacity(0.1))
                                                    .foregroundColor(item.decision == .returned ? .white : .primary)
                                                    .cornerRadius(8)
                                            }
                                        }
                                    }
                                    .padding()
                                    .background(Color.secondary.opacity(0.04))
                                    .cornerRadius(12)
                                }
                            }

                            VStack(spacing: 6) {
                                HStack {
                                    Text("Karttan Çekilecek Tutar:")
                                    Spacer()
                                    Text("\(Int(session.calculatedCharge)) TL")
                                        .fontWeight(.black)
                                        .foregroundColor(.orange)
                                }
                                HStack {
                                    Text("İade / Serbest Kalan Bloke:")
                                    Spacer()
                                    Text("\(Int(session.calculatedRefund)) TL")
                                        .foregroundColor(.green)
                                        .fontWeight(.bold)
                                }
                            }
                            .font(.subheadline)
                            .padding()
                            .background(Color.secondary.opacity(0.06))
                            .cornerRadius(12)

                            Button {
                                if sessionManager.completeSettlement() != nil {
                                    showingReceipt = true
                                }
                            } label: {
                                Text("Alışverişi Tamamla & Kuryeyi Uğurla")
                                    .font(.headline)
                                    .foregroundColor(.white)
                                    .frame(maxWidth: .infinity)
                                    .padding()
                                    .background(session.isAllDecided ? Color.green : Color.secondary.opacity(0.3))
                                    .cornerRadius(14)
                            }
                            .disabled(!session.isAllDecided)
                        }

                        if session.status == .completed, let settlement = session.settlement {
                            VStack(spacing: 12) {
                                Image(systemName: "checkmark.seal.fill")
                                    .font(.system(size: 50))
                                    .foregroundColor(.green)

                                Text("Alışveriş Başarıyla Tamamlandı")
                                    .font(.headline)
                                    .fontWeight(.bold)

                                Text("Fiş No: \(settlement.receiptNumber)")
                                    .font(.caption)
                                    .fontDesign(.monospaced)

                                Text("Kartınızdan \(Int(settlement.finalChargedAmount)) TL tahsil edildi. Kalan \(Int(settlement.refundedAmount)) TL bloke anında çözüldü.")
                                    .font(.caption)
                                    .foregroundColor(.secondary)
                                    .multilineTextAlignment(.center)

                                Button("Kapat") {
                                    dismiss()
                                }
                                .padding(.top, 8)
                            }
                            .padding()
                            .background(Color.secondary.opacity(0.05))
                            .cornerRadius(16)
                        }
                    }
                    .padding()
                }
                .navigationTitle("Kapıda Deneme")
                .inlineTitleDisplayMode()
                .toolbar {
                    ToolbarItem(placement: .cancellationAction) {
                        Button("Kapat") { dismiss() }
                    }
                }
            }
        }
    }

    private func formattedTime(_ totalSeconds: Int) -> String {
        let mins = totalSeconds / 60
        let secs = totalSeconds % 60
        return String(format: "%02d:%02d", mins, secs)
    }
}
