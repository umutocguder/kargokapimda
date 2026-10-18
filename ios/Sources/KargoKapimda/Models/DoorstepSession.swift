/**
 * Created by 11Hopem
 * Copyright (c) 2026 11hopem. All rights reserved.
 * Licensed under 11Hopem Proprietary License.
 */

import Foundation

public enum SessionStatus: String, Codable, Sendable {
    case requested = "REQUESTED"
    case dispatched = "DISPATCHED"
    case atDoor = "AT_DOOR"
    case fittingInProgress = "FITTING_IN_PROGRESS"
    case settling = "SETTLING"
    case completed = "COMPLETED"
    case cancelled = "CANCELLED"
}

public enum FittingTier: String, Codable, Sendable {
    case standard = "STANDARD"
    case vipExpress = "VIP_EXPRESS"
}

public enum ItemFittingDecision: String, Codable, Sendable {
    case pending = "PENDING"
    case kept = "KEPT"
    case returned = "RETURNED"
}

public struct TryBagItem: Identifiable, Codable, Hashable, Sendable {
    public let id: String
    public let productId: String
    public let title: String
    public let brand: String
    public let variantId: String
    public let size: String
    public let color: String
    public let price: Double
    public let imageUrl: String
    public var decision: ItemFittingDecision

    public init(
        id: String = UUID().uuidString,
        productId: String,
        title: String,
        brand: String,
        variantId: String,
        size: String,
        color: String,
        price: Double,
        imageUrl: String,
        decision: ItemFittingDecision = .pending
    ) {
        self.id = id
        self.productId = productId
        self.title = title
        self.brand = brand
        self.variantId = variantId
        self.size = size
        self.color = color
        self.price = price
        self.imageUrl = imageUrl
        self.decision = decision
    }
}

public struct DoorstepSettlement: Codable, Hashable, Sendable {
    public let receiptNumber: String
    public let totalPreAuthorized: Double
    public let finalChargedAmount: Double
    public let refundedAmount: Double
    public let feeCharged: Double
    public let feeWaived: Bool
    public let completedAt: Date

    public init(
        receiptNumber: String,
        totalPreAuthorized: Double,
        finalChargedAmount: Double,
        refundedAmount: Double,
        feeCharged: Double = 0,
        feeWaived: Bool = true,
        completedAt: Date = Date()
    ) {
        self.receiptNumber = receiptNumber
        self.totalPreAuthorized = totalPreAuthorized
        self.finalChargedAmount = finalChargedAmount
        self.refundedAmount = refundedAmount
        self.feeCharged = feeCharged
        self.feeWaived = feeWaived
        self.completedAt = completedAt
    }
}

public struct DoorstepSession: Identifiable, Codable, Sendable {
    public let id: String
    public var status: SessionStatus
    public var tier: FittingTier
    public var items: [TryBagItem]
    public let courier: Courier
    public let otpCode: String
    public let preAuthAmount: Double
    public let fittingFeeIfAllReturned: Double
    public let expressFee: Double
    public var fittingStartedAt: Date?
    public var settlement: DoorstepSettlement?

    public init(
        id: String = "ses-ios-\(UUID().uuidString.prefix(8))",
        status: SessionStatus = .dispatched,
        tier: FittingTier = .standard,
        items: [TryBagItem],
        courier: Courier,
        otpCode: String = String(Int.random(in: 1000...9999)),
        preAuthAmount: Double,
        fittingFeeIfAllReturned: Double = 149,
        expressFee: Double = 99,
        fittingStartedAt: Date? = nil,
        settlement: DoorstepSettlement? = nil
    ) {
        self.id = id
        self.status = status
        self.tier = tier
        self.items = items
        self.courier = courier
        self.otpCode = otpCode
        self.preAuthAmount = preAuthAmount
        self.fittingFeeIfAllReturned = fittingFeeIfAllReturned
        self.expressFee = expressFee
        self.fittingStartedAt = fittingStartedAt
        self.settlement = settlement
    }

    public var calculatedCharge: Double {
        let keptTotal = items.filter { $0.decision == .kept }.reduce(0) { $0 + $1.price }
        if isAllDecided {
            if keptTotal == 0 {
                return min(preAuthAmount, fittingFeeIfAllReturned + (tier == .vipExpress ? expressFee : 0))
            } else {
                return keptTotal + (tier == .vipExpress ? expressFee : 0)
            }
        }
        return keptTotal
    }

    public var calculatedRefund: Double {
        max(0, preAuthAmount - calculatedCharge)
    }

    public var isAllDecided: Bool {
        !items.contains { $0.decision == .pending }
    }
}
