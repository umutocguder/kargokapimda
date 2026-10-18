/**
 * Created by 11Hopem
 * Copyright (c) 2026 11hopem. All rights reserved.
 * Licensed under 11Hopem Proprietary License.
 */

import Foundation
import Combine

@MainActor
public final class DoorstepSessionManager: ObservableObject {
    @Published public private(set) var tryBag: [TryBagItem] = []
    @Published public private(set) var activeSession: DoorstepSession?
    @Published public var errorMessage: String?

    public let maxBagLimit = 5

    public init() {}

    public var totalBagPreAuth: Double {
        tryBag.reduce(0) { $0 + $1.price }
    }

    public func totalPreAuthAmount(tier: FittingTier = .standard, expressFee: Double = 99) -> Double {
        tier == .vipExpress ? totalBagPreAuth + expressFee : totalBagPreAuth
    }

    public func addToTryBag(product: Product, variant: ProductVariant) {
        guard tryBag.count < maxBagLimit else {
            errorMessage = "En fazla \(maxBagLimit) parça deneme ürünü ekleyebilirsiniz."
            return
        }

        if tryBag.contains(where: { $0.productId == product.id && $0.variantId == variant.id }) {
            errorMessage = "Bu beden zaten deneme sepetinizde ekli."
            return
        }

        let currentProductCount = tryBag.filter { $0.productId == product.id }.count
        guard currentProductCount < product.maxTryQtyPerItem else {
            errorMessage = "Bu üründen en fazla \(product.maxTryQtyPerItem) farklı beden deneyebilirsiniz."
            return
        }

        let item = TryBagItem(
            productId: product.id,
            title: product.title,
            brand: product.brand,
            variantId: variant.id,
            size: variant.size,
            color: variant.color,
            price: product.price,
            imageUrl: product.imageUrl
        )

        tryBag.append(item)
        errorMessage = nil
    }

    public func removeFromTryBag(itemId: String) {
        tryBag.removeAll { $0.id == itemId }
    }

    public func clearBag() {
        tryBag.removeAll()
    }

    public func startSession(
        courier: Courier = MockDataService.sampleCourier,
        tier: FittingTier = .standard,
        expressFee: Double = 99,
        fittingFeeIfAllReturned: Double = 149
    ) {
        guard !tryBag.isEmpty else {
            errorMessage = "Deneme sepetiniz boş."
            return
        }

        let preAuth = totalPreAuthAmount(tier: tier, expressFee: expressFee)
        let session = DoorstepSession(
            tier: tier,
            items: tryBag,
            courier: courier,
            preAuthAmount: preAuth,
            fittingFeeIfAllReturned: fittingFeeIfAllReturned,
            expressFee: expressFee
        )

        self.activeSession = session
        errorMessage = nil
    }

    public func courierArrived(otp: String) -> Bool {
        guard var session = activeSession else { return false }
        guard session.otpCode == otp else {
            errorMessage = "Hatalı doğrulama kodu."
            return false
        }

        session.status = .fittingInProgress
        session.fittingStartedAt = Date()
        self.activeSession = session
        return true
    }

    public func setItemDecision(itemId: String, decision: ItemFittingDecision) {
        guard var session = activeSession else { return }
        if let idx = session.items.firstIndex(where: { $0.id == itemId }) {
            session.items[idx].decision = decision
            self.activeSession = session
        }
    }

    public func completeSettlement() -> DoorstepSettlement? {
        guard var session = activeSession else { return nil }
        guard session.isAllDecided else {
            errorMessage = "Lütfen tüm parçalar için Al/İade kararını veriniz."
            return nil
        }

        let finalCharge = session.calculatedCharge
        let refund = session.calculatedRefund
        let receiptNo = "KP-\(Int.random(in: 10000000...99999999))"

        let keptCount = session.items.filter { $0.decision == .kept }.count
        let feeCharged = keptCount == 0 
            ? (session.fittingFeeIfAllReturned + (session.tier == .vipExpress ? session.expressFee : 0))
            : (session.tier == .vipExpress ? session.expressFee : 0)
        let feeWaived = keptCount > 0

        let settlement = DoorstepSettlement(
            receiptNumber: receiptNo,
            totalPreAuthorized: session.preAuthAmount,
            finalChargedAmount: finalCharge,
            refundedAmount: refund,
            feeCharged: feeCharged,
            feeWaived: feeWaived
        )

        session.status = .completed
        session.settlement = settlement
        self.activeSession = session
        self.clearBag()
        return settlement
    }
}
