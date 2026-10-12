/**
 * Created by 11Hopem
 * Copyright (c) 2026 11hopem. All rights reserved.
 * Licensed under 11Hopem Proprietary License.
 */

import Foundation

public struct Courier: Identifiable, Codable, Hashable, Sendable {
    public let id: String
    public let name: String
    public let phone: String
    public let vehicle: String
    public let plate: String
    public let rating: Double
    public let totalDeliveries: Int

    public init(
        id: String,
        name: String,
        phone: String,
        vehicle: String,
        plate: String,
        rating: Double,
        totalDeliveries: Int
    ) {
        self.id = id
        self.name = name
        self.phone = phone
        self.vehicle = vehicle
        self.plate = plate
        self.rating = rating
        self.totalDeliveries = totalDeliveries
    }
}
