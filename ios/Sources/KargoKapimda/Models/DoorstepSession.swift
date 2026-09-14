/**
 * Created by 11hopem (11 Hopem Software Ltd. Şti.)
 * Copyright (c) 2026 11hopem. All rights reserved.
 * Licensed under 11 Hopem Software Proprietary License.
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
    public let completedAt: Date

    public init(
        receiptNumber: String,
        totalPreAuthorized: Double,
        finalChargedAmount: Double,
        refundedAmount: Double,
        completedAt: Date = Date()
    ) {
        self.receiptNumber = receiptNumber
        self.totalPreAuthorized = totalPreAuthorized
        self.finalChargedAmount = finalChargedAmount
        self.refundedAmount = refundedAmount
        self.completedAt = completedAt
    }
}

public struct DoorstepSession: Identifiable, Codable, Sendable {
    public let id: String
    public var status: SessionStatus
    public var items: [TryBagItem]
    public let courier: Courier
    public let otpCode: String
    public let preAuthAmount: Double
    public var fittingStartedAt: Date?
    public var settlement: DoorstepSettlement?

    public init(
        id: String = "ses-ios-\(UUID().uuidString.prefix(8))",
        status: SessionStatus = .dispatched,
        items: [TryBagItem],
        courier: Courier,
        otpCode: String = String(Int.random(in: 1000...9999)),
        preAuthAmount: Double,
        fittingStartedAt: Date? = nil,
        settlement: DoorstepSettlement? = nil
    ) {
        self.id = id
        self.status = status
        self.items = items
        self.courier = courier
        self.otpCode = otpCode
        self.preAuthAmount = preAuthAmount
        self.fittingStartedAt = fittingStartedAt
        self.settlement = settlement
    }

    public var calculatedCharge: Double {
        items.filter { $0.decision == .kept }.reduce(0) { $0 + $1.price }
    }

    public var calculatedRefund: Double {
        preAuthAmount - calculatedCharge
    }

    public var isAllDecided: Bool {
        !items.contains { $0.decision == .pending }
    }
}
