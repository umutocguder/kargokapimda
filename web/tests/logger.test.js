/**
 * Created by 11Hopem
 * Copyright (c) 2026 11hopem. All rights reserved.
 * Licensed under 11Hopem Proprietary License.
 */

import test from 'node:test';
import assert from 'node:assert/strict';
import { TelemetryLogger, scrubSensitiveData, toFirestoreFields } from '../src/telemetry/logger.js';
import { FIREBASE_ECOSYSTEM_CONFIG } from '../src/telemetry/firebaseConfig.js';

test('FIREBASE_ECOSYSTEM_CONFIG targets umutocgdr@gmail.com and hopem-software-cloud', () => {
  assert.equal(FIREBASE_ECOSYSTEM_CONFIG.account, 'umutocgdr@gmail.com');
  assert.equal(FIREBASE_ECOSYSTEM_CONFIG.projectId, 'hopem-software-cloud');
});

test('scrubSensitiveData redacts sensitive keys, TCKN and credit card numbers in web client', () => {
  const sensitivePayload = {
    username: 'shopper',
    password: 'supersecretpassword123',
    token: 'jwt-token-xyz',
    userTckn: '12345678901',
    payment: {
      creditCard: '4543 1234 5678 9012',
      cvv: '123',
      description: 'Checkout attempt by user with TCKN 23456789012'
    }
  };

  const scrubbed = scrubSensitiveData(sensitivePayload);
  assert.equal(scrubbed.username, 'shopper');
  assert.equal(scrubbed.password, '***REDACTED***');
  assert.equal(scrubbed.token, '***REDACTED***');
  assert.equal(scrubbed.payment.cvv, '***REDACTED***');
  assert.equal(scrubbed.payment.creditCard, '***REDACTED***');
  assert.equal(scrubbed.payment.description.includes('***TCKN_REDACTED***'), true);
});

test('toFirestoreFields correctly maps JavaScript types to Firestore REST types in web client', () => {
  const sample = {
    title: 'Bag Item Added',
    quantity: 2,
    price: 349.99,
    inStock: true,
    promo: null,
    metadata: { size: 'M' }
  };

  const fields = toFirestoreFields(sample);
  assert.equal(fields.title.stringValue, 'Bag Item Added');
  assert.equal(fields.quantity.integerValue, '2');
  assert.equal(fields.price.doubleValue, 349.99);
  assert.equal(fields.inStock.booleanValue, true);
  assert.equal(fields.promo.nullValue, null);
  assert.ok(fields.metadata.stringValue.includes('M'));
});

test('TelemetryLogger handles multi-level logging and buffer rolling in web client', () => {
  const logger = new TelemetryLogger({ appName: 'kargo-web-test' });

  const infoLog = logger.info('Product viewed', { productId: 'p-101' });
  assert.equal(infoLog.level, 'INFO');
  assert.equal(infoLog.targetCollection, 'app_logs');

  const secLog = logger.security('CSRF token checked', { valid: true });
  assert.equal(secLog.level, 'SECURITY');
  assert.equal(secLog.targetCollection, 'security_audit_logs');

  const crashLog = logger.crash('Render tree crashed');
  assert.equal(crashLog.level, 'CRASH');
  assert.equal(crashLog.targetCollection, 'crash_logs');

  const teleLog = logger.telemetry('size_button_clicked', { size: 'XL' });
  assert.equal(teleLog.level, 'TELEMETRY');
  assert.equal(teleLog.targetCollection, 'telemetry_logs');

  const visLog = logger.visitor('landing_page_opened', { referrer: 'direct' });
  assert.equal(visLog.level, 'VISITOR');
  assert.equal(visLog.targetCollection, 'visitor_logs');

  const perfLog = logger.performance('first_contentful_paint', 450);
  assert.equal(perfLog.level, 'PERF');

  assert.equal(logger.inMemoryBuffer.length, 6);
  assert.equal(logger.getRecentLogs(3).length, 3);

  logger.clearLogs();
  assert.equal(logger.inMemoryBuffer.length, 0);
});
