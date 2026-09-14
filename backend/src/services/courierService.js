/**
 * Created by 11hopem (11 Hopem Software Ltd. Şti.)
 * Copyright (c) 2026 11hopem. All rights reserved.
 * Licensed under 11 Hopem Software Proprietary License.
 */

export class CourierService {
  constructor() {
    this.couriers = [
      {
        id: 'cour-01',
        name: 'Ahmet Yılmaz',
        phone: '+90 (555) 301 22 11',
        vehicleType: 'Elektrikli Scooter / Kargo Çantalı',
        plate: '34 KK 7810',
        rating: 4.96,
        totalDeliveries: 1420,
        status: 'AVAILABLE',
        currentLocation: { lat: 41.0682, lng: 28.9890 } // Istanbul Levent
      },
      {
        id: 'cour-02',
        name: 'Burak Demir',
        phone: '+90 (555) 412 88 90',
        vehicleType: 'Kargo Van (Askılı Kıyafet Bölmeli)',
        plate: '34 TRY 552',
        rating: 4.92,
        totalDeliveries: 980,
        status: 'AVAILABLE',
        currentLocation: { lat: 41.0421, lng: 29.0063 } // Istanbul Beşiktaş
      }
    ];
  }

  assignNearestCourier(address) {
    // In production this computes geospatial distance, here we pick the best available
    const available = this.couriers.find(c => c.status === 'AVAILABLE') || this.couriers[0];
    return {
      ...available,
      assignedAt: new Date().toISOString(),
      estimatedArrivalMinutes: 25
    };
  }

  generateDoorstepOtp() {
    return Math.floor(1000 + Math.random() * 9000).toString();
  }
}
