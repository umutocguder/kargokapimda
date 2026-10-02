/**
 * Created by 11hopem (11 Hopem Software Ltd. Şti.)
 * Contact: umutocgdr@gmail.com
 *
 * Copyright (c) 2026 11hopem. All rights reserved.
 * Licensed under proprietary software license terms.
 * Any unauthorized reproduction, transfer, or distribution is strictly prohibited.
 */

import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const BACKEND_ROOT = path.resolve(__dirname, '../../');

export const BACKUP_DIR = path.join(BACKEND_ROOT, 'data', 'backups');
export const LATEST_BACKUP_PATH = path.join(BACKUP_DIR, 'kargo_latest_backup.json');
export const CHECKSUM_LOG_PATH = path.join(BACKUP_DIR, 'kargo_checksums.json');

export class BackupService {
  constructor(catalogService = null, trySessionService = null) {
    this.catalogService = catalogService;
    this.trySessionService = trySessionService;
  }

  getSnapshotData() {
    let products = [];
    if (this.catalogService) {
      if (typeof this.catalogService.getAllProducts === 'function') {
        products = this.catalogService.getAllProducts();
      } else if (Array.isArray(this.catalogService.products)) {
        products = this.catalogService.products;
      }
    }
    const sessions = this.trySessionService && this.trySessionService.sessions ?
      Array.from(this.trySessionService.sessions.values()) : [];


    return {
      version: '1.0.0',
      timestamp: new Date().toISOString(),
      productsCount: products.length,
      sessionsCount: sessions.length,
      products,
      sessions
    };
  }

  createBackup(customData = null) {
    const data = customData || this.getSnapshotData();
    const rawData = JSON.stringify(data, null, 2);

    if (!fs.existsSync(BACKUP_DIR)) {
      fs.mkdirSync(BACKUP_DIR, { recursive: true });
    }

    const sha256 = crypto.createHash('sha256').update(rawData).digest('hex');
    const dateStr = new Date().toISOString().replace(/[:.]/g, '-');
    const timestampedPath = path.join(BACKUP_DIR, `kargo_backup_${dateStr}.json`);

    fs.writeFileSync(timestampedPath, rawData, 'utf-8');
    fs.writeFileSync(LATEST_BACKUP_PATH, rawData, 'utf-8');

    const metadata = {
      timestamp: new Date().toISOString(),
      productsCount: data.productsCount,
      sessionsCount: data.sessionsCount,
      sha256,
      fileSize: Buffer.byteLength(rawData, 'utf-8'),
      backupFile: path.basename(timestampedPath),
      latestBackupFile: path.basename(LATEST_BACKUP_PATH)
    };

    let checksumLog = [];
    if (fs.existsSync(CHECKSUM_LOG_PATH)) {
      try {
        checksumLog = JSON.parse(fs.readFileSync(CHECKSUM_LOG_PATH, 'utf-8'));
        if (!Array.isArray(checksumLog)) checksumLog = [];
      } catch {
        checksumLog = [];
      }
    }

    checksumLog.unshift(metadata);
    if (checksumLog.length > 30) checksumLog = checksumLog.slice(0, 30);
    fs.writeFileSync(CHECKSUM_LOG_PATH, JSON.stringify(checksumLog, null, 2), 'utf-8');

    return metadata;
  }

  verifyDataIntegrity() {
    if (!fs.existsSync(LATEST_BACKUP_PATH)) return false;

    try {
      const raw = fs.readFileSync(LATEST_BACKUP_PATH, 'utf-8');
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed.products) && parsed.products.length > 0;
    } catch {
      return false;
    }
  }

  restoreFromLatestBackup() {
    if (!fs.existsSync(LATEST_BACKUP_PATH)) {
      throw new Error('Latest backup file does not exist');
    }

    const raw = fs.readFileSync(LATEST_BACKUP_PATH, 'utf-8');
    const parsed = JSON.parse(raw);

    if (!Array.isArray(parsed.products) || parsed.products.length === 0) {
      throw new Error('Corrupted or invalid backup data');
    }

    if (this.catalogService) {
      this.catalogService.products = parsed.products;
    }
    if (this.trySessionService && Array.isArray(parsed.sessions)) {
      this.trySessionService.sessions = new Map(parsed.sessions.map(s => [s.id, s]));
    }

    return parsed.products.length;
  }
}
