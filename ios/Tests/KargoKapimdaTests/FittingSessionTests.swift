/**
 * Created by 11Hopem
 * Copyright (c) 2026 11hopem. All rights reserved.
 * Licensed under 11Hopem Proprietary License.
 */

import XCTest
@testable import KargoKapimda

@MainActor
final class FittingSessionTests: XCTestCase {
    let coatProduct = Product(
        id: "prod-001",
        title: "Kaşmir Kaban",
        brand: "Maison Blanc",
        category: "Giyim",
        price: 3450,
        originalPrice: 4200,
        rating: 4.9,
        reviewCount: 300,
        isTryAtDoorEligible: true,
        maxTryQtyPerItem: 3,
        description: "Test",
        imageUrl: "",
        variants: [
            ProductVariant(id: "v-s", size: "S", color: "Camel", stock: 10),
            ProductVariant(id: "v-m", size: "M", color: "Camel", stock: 15),
            ProductVariant(id: "v-l", size: "L", color: "Camel", stock: 8)
        ]
    )

    func testAddMultipleSizesToTryBag() {
        let manager = DoorstepSessionManager()
        manager.addToTryBag(product: coatProduct, variant: coatProduct.variants[0])
        manager.addToTryBag(product: coatProduct, variant: coatProduct.variants[1])

        XCTAssertEqual(manager.tryBag.count, 2)
        XCTAssertEqual(manager.totalBagPreAuth, 6900)
    }

    func testMaxItemPerProductLimit() {
        let manager = DoorstepSessionManager()
        manager.addToTryBag(product: coatProduct, variant: coatProduct.variants[0])
        manager.addToTryBag(product: coatProduct, variant: coatProduct.variants[1])
        manager.addToTryBag(product: coatProduct, variant: coatProduct.variants[2])

        // Attempting to add 4th variant when limit is 3
        let extraVariant = ProductVariant(id: "v-xl", size: "XL", color: "Camel", stock: 5)
        manager.addToTryBag(product: coatProduct, variant: extraVariant)

        XCTAssertEqual(manager.tryBag.count, 3)
        XCTAssertNotNil(manager.errorMessage)
    }

    func testCourierArrivedWithOtpValidation() {
        let manager = DoorstepSessionManager()
        manager.addToTryBag(product: coatProduct, variant: coatProduct.variants[0])
        manager.startSession()

        guard let session = manager.activeSession else {
            XCTFail("Session should be created")
            return
        }

        // Wrong OTP fails
        let wrongResult = manager.courierArrived(otp: "0000")
        XCTAssertFalse(wrongResult)
        XCTAssertEqual(manager.activeSession?.status, .dispatched)

        // Correct OTP succeeds and starts fitting
        let correctResult = manager.courierArrived(otp: session.otpCode)
        XCTAssertTrue(correctResult)
        XCTAssertEqual(manager.activeSession?.status, .fittingInProgress)
        XCTAssertNotNil(manager.activeSession?.fittingStartedAt)
    }

    func testDoorstepSettlementPartialKeepAndRefund() {
        let manager = DoorstepSessionManager()
        manager.addToTryBag(product: coatProduct, variant: coatProduct.variants[0]) // 3450 TL
        manager.addToTryBag(product: coatProduct, variant: coatProduct.variants[1]) // 3450 TL
        manager.startSession()

        let otp = manager.activeSession!.otpCode
        _ = manager.courierArrived(otp: otp)

        let items = manager.activeSession!.items
        // Customer keeps size M, returns size S
        manager.setItemDecision(itemId: items[0].id, decision: .returned)
        manager.setItemDecision(itemId: items[1].id, decision: .kept)

        let settlement = manager.completeSettlement()
        XCTAssertNotNil(settlement)
        XCTAssertEqual(settlement?.finalChargedAmount, 3450)
        XCTAssertEqual(settlement?.refundedAmount, 3450)
        XCTAssertEqual(settlement?.totalPreAuthorized, 6900)
        XCTAssertEqual(settlement?.feeWaived, true)
        XCTAssertEqual(settlement?.feeCharged, 0)
        XCTAssertTrue(settlement!.receiptNumber.starts(with: "KP-"))
        XCTAssertEqual(manager.activeSession?.status, .completed)
        XCTAssertEqual(manager.tryBag.count, 0) // Bag reset
    }

    func testDoorstepSettlementAllReturnedChargesFittingFee() {
        let manager = DoorstepSessionManager()
        manager.addToTryBag(product: coatProduct, variant: coatProduct.variants[0]) // 3450 TL
        manager.startSession()

        let otp = manager.activeSession!.otpCode
        _ = manager.courierArrived(otp: otp)

        let items = manager.activeSession!.items
        manager.setItemDecision(itemId: items[0].id, decision: .returned)

        let settlement = manager.completeSettlement()
        XCTAssertNotNil(settlement)
        XCTAssertEqual(settlement?.finalChargedAmount, 149)
        XCTAssertEqual(settlement?.refundedAmount, 3450 - 149)
        XCTAssertEqual(settlement?.feeWaived, false)
        XCTAssertEqual(settlement?.feeCharged, 149)
    }

    func testVipExpressSessionTier() {
        let manager = DoorstepSessionManager()
        manager.addToTryBag(product: coatProduct, variant: coatProduct.variants[0]) // 3450 TL
        manager.startSession(tier: .vipExpress, expressFee: 99)

        XCTAssertEqual(manager.activeSession?.tier, .vipExpress)
        XCTAssertEqual(manager.activeSession?.preAuthAmount, 3450 + 99)
    }
}

