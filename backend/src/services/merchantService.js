/**
 * Created by 11Hopem
 * Copyright (c) 2026 11hopem. All rights reserved.
 * Licensed under 11Hopem Proprietary License.
 */

import { MerchantTier } from '../models/types.js';

export class MerchantService {
  constructor(trySessionService) {
    this.trySessionService = trySessionService;
    this.merchants = new Map();
    this.apiKeys = new Map();
    this._seedDefaultMerchants();
  }

  _seedDefaultMerchants() {
    this.registerMerchant({
      id: 'mch_boutique_01',
      name: 'Nisantasi Moda & Butik',
      email: 'partners@nisantasimoda.com',
      website: 'https://nisantasimoda.com',
      tier: MerchantTier.BOUTIQUE,
      apiKey: 'kk_live_test_7f9b8c2d1e',
      settings: {
        minBasketAmount: 1500,
        fittingFeeIfAllReturned: 149,
        fittingDurationMinutes: 15,
        expressEnabled: true,
        expressFee: 99
      }
    });
  }

  registerMerchant({
    id,
    name,
    email,
    website = '',
    tier = MerchantTier.BOUTIQUE,
    apiKey,
    settings = {}
  }) {
    if (!name || !email) {
      throw new Error('Merchant name and email are required');
    }

    const merchantId = id || `mch_${Date.now()}_${Math.floor(Math.random() * 1000)}`;
    const generatedApiKey = apiKey || `kk_live_${Math.random().toString(36).substring(2)}${Math.random().toString(36).substring(2)}`;

    const merchant = {
      id: merchantId,
      name,
      email,
      website,
      tier,
      apiKey: generatedApiKey,
      settings: {
        minBasketAmount: settings.minBasketAmount ?? 1500,
        fittingFeeIfAllReturned: settings.fittingFeeIfAllReturned ?? 149,
        fittingDurationMinutes: settings.fittingDurationMinutes ?? 15,
        expressEnabled: settings.expressEnabled ?? true,
        expressFee: settings.expressFee ?? 99
      },
      createdAt: new Date().toISOString()
    };

    this.merchants.set(merchantId, merchant);
    this.apiKeys.set(generatedApiKey, merchantId);

    return merchant;
  }

  getMerchantById(merchantId) {
    return this.merchants.get(merchantId) || null;
  }

  getMerchantByApiKey(apiKey) {
    const merchantId = this.apiKeys.get(apiKey);
    if (!merchantId) return null;
    return this.getMerchantById(merchantId);
  }

  updateSettings(merchantId, newSettings = {}) {
    const merchant = this.getMerchantById(merchantId);
    if (!merchant) {
      throw new Error(`Merchant not found: ${merchantId}`);
    }

    merchant.settings = {
      ...merchant.settings,
      ...newSettings
    };

    return merchant;
  }

  getMerchantSessions(merchantId) {
    if (!this.trySessionService) return [];
    const allSessions = Array.from(this.trySessionService.sessions.values());
    return allSessions.filter(s => s.merchantId === merchantId);
  }

  getMerchantAnalytics(merchantId) {
    const merchant = this.getMerchantById(merchantId);
    if (!merchant) {
      throw new Error(`Merchant not found: ${merchantId}`);
    }

    const sessions = this.getMerchantSessions(merchantId);
    const totalSessions = sessions.length;
    let totalItemsTried = 0;
    let totalItemsKept = 0;
    let totalItemsReturned = 0;
    let totalGmv = 0;
    let netRevenue = 0;
    let totalFeesCollected = 0;

    for (const session of sessions) {
      totalGmv += session.preAuthAmount || 0;
      totalItemsTried += (session.items || []).length;

      if (session.settlement) {
        totalItemsKept += session.settlement.keptItemsCount || 0;
        totalItemsReturned += session.settlement.returnedItemsCount || 0;
        netRevenue += session.settlement.finalChargedAmount || 0;
        if (session.settlement.feeCharged) {
          totalFeesCollected += session.settlement.feeCharged;
        }
      }
    }

    const conversionRate = totalItemsTried > 0
      ? Number(((totalItemsKept / totalItemsTried) * 100).toFixed(1))
      : 76.5; // Baseline industry average for demo

    // Each kept item at doorstep prevented a traditional return cargo round-trip (~140 TRY handling + return freight)
    const estimatedSavedReturnCost = totalItemsKept * 140;

    // Platform commission (3.5% of net merchandise value)
    const platformCommission = Number((netRevenue * 0.035).toFixed(2));

    return {
      merchantId: merchant.id,
      merchantName: merchant.name,
      tier: merchant.tier,
      totalSessions,
      totalItemsTried,
      totalItemsKept,
      totalItemsReturned,
      conversionRate,
      estimatedSavedReturnCost,
      totalGmv,
      netRevenue,
      totalFeesCollected,
      platformCommission,
      settings: merchant.settings,
      generatedAt: new Date().toISOString()
    };
  }
}
