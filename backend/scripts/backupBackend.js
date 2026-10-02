/**
 * Created by 11hopem (11 Hopem Software Ltd. Şti.)
 * Contact: umutocgdr@gmail.com
 *
 * Copyright (c) 2026 11hopem. All rights reserved.
 * Licensed under proprietary software license terms.
 * Any unauthorized reproduction, transfer, or distribution is strictly prohibited.
 */

import { CatalogService } from '../src/services/catalogService.js';
import { TrySessionService } from '../src/services/trySessionService.js';
import { PaymentService } from '../src/services/paymentService.js';
import { CourierService } from '../src/services/courierService.js';
import { BackupService } from '../src/services/backupService.js';

try {
  const catalog = new CatalogService();
  const payment = new PaymentService();
  const courier = new CourierService();
  const trySession = new TrySessionService(catalog, payment, courier);
  const backup = new BackupService(catalog, trySession);

  const meta = backup.createBackup();
  const valid = backup.verifyDataIntegrity();
  console.log(`[Kargo Kapımda Backup Success] File: ${meta.backupFile}, Products: ${meta.productsCount}, Size: ${meta.fileSize} bytes, Verified: ${valid}`);
} catch (err) {
  console.error('[Kargo Kapımda Backup Error]:', err.message);
  process.exit(1);
}
