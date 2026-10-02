/**
 * Created by 11hopem (11 Hopem Software Ltd. Şti.)
 * Contact: umutocgdr@gmail.com
 *
 * Copyright (c) 2026 11hopem. All rights reserved.
 * Licensed under proprietary software license terms.
 * Any unauthorized reproduction, transfer, or distribution is strictly prohibited.
 */

import test from 'node:test';
import assert from 'node:assert';
import fs from 'node:fs';
import { CatalogService } from '../src/services/catalogService.js';
import { TrySessionService } from '../src/services/trySessionService.js';
import { PaymentService } from '../src/services/paymentService.js';
import { CourierService } from '../src/services/courierService.js';
import { BackupService, LATEST_BACKUP_PATH, CHECKSUM_LOG_PATH } from '../src/services/backupService.js';

test('Kargo Kapımda Backend Data Backup - creation, integrity, and restoration', () => {
  const catalog = new CatalogService();
  const payment = new PaymentService();
  const courier = new CourierService();
  const trySession = new TrySessionService(catalog, payment, courier);
  const backup = new BackupService(catalog, trySession);

  // 1. Create backup
  const meta = backup.createBackup();
  assert.ok(meta.sha256, 'SHA-256 must be computed');
  assert.ok(meta.productsCount > 0, 'Products count must be greater than zero');
  assert.strictEqual(fs.existsSync(LATEST_BACKUP_PATH), true, 'Latest backup file must exist');
  assert.strictEqual(fs.existsSync(CHECKSUM_LOG_PATH), true, 'Checksums audit log must exist');

  // 2. Verify integrity
  const isValid = backup.verifyDataIntegrity();
  assert.strictEqual(isValid, true, 'Latest backup must be valid JSON array of products');

  // 3. Test restore
  catalog.products = [];
  assert.strictEqual(catalog.products.length, 0);

  const restoredCount = backup.restoreFromLatestBackup();
  assert.strictEqual(restoredCount, meta.productsCount, 'Restored count must match backed up count');
  assert.strictEqual(catalog.products.length, meta.productsCount, 'Catalog products must be fully restored');
});
