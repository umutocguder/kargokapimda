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

test('scrubSensitiveData redacts sensitive keys, TCKN and credit card numbers', () => {
  const sensitivePayload = {
    username: 'kargouser',
    password: 'supersecretpassword123',
    token: 'jwt-token-xyz',
    userTckn: '12345678901',
    payment: {
      creditCard: '4543 1234 5678 9012',
      cvv: '123',
      description: 'Pre-auth hold for customer with TCKN 23456789012'
    }
  };

  const scrubbed = scrubSensitiveData(sensitivePayload);
  assert.equal(scrubbed.username, 'kargouser');
  assert.equal(scrubbed.password, '***REDACTED***');
  assert.equal(scrubbed.token, '***REDACTED***');
  assert.equal(scrubbed.payment.cvv, '***REDACTED***');
  assert.equal(scrubbed.payment.creditCard, '***REDACTED***');
  assert.equal(scrubbed.payment.description.includes('***TCKN_REDACTED***'), true);
});

test('toFirestoreFields correctly maps JavaScript types to Firestore REST types', () => {
  const sample = {
    title: 'Doorstep Fitting Session Created',
    itemCount: 4,
    preAuthAmount: 1250.5,
    isVip: true,
    cancelledAt: null,
    metadata: { courier: 'Express-5' }
  };

  const fields = toFirestoreFields(sample);
  assert.equal(fields.title.stringValue, 'Doorstep Fitting Session Created');
  assert.equal(fields.itemCount.integerValue, '4');
  assert.equal(fields.preAuthAmount.doubleValue, 1250.5);
  assert.equal(fields.isVip.booleanValue, true);
  assert.equal(fields.cancelledAt.nullValue, null);
  assert.ok(fields.metadata.stringValue.includes('Express-5'));
});

test('TelemetryLogger handles multi-level logging and buffer rolling', () => {
  const logger = new TelemetryLogger({ appName: 'kargo-backend-test' });

  const infoLog = logger.info('Session created', { sessionId: 'ses-101' });
  assert.equal(infoLog.level, 'INFO');
  assert.equal(infoLog.targetCollection, 'app_logs');

  const secLog = logger.security('API key authentication attempt', { merchantId: 'm-001' });
  assert.equal(secLog.level, 'SECURITY');
  assert.equal(secLog.targetCollection, 'security_audit_logs');

  const crashLog = logger.crash('Payment gateway timeout');
  assert.equal(crashLog.level, 'CRASH');
  assert.equal(crashLog.targetCollection, 'crash_logs');

  const teleLog = logger.telemetry('fitting_timer_started', { durationMinutes: 15 });
  assert.equal(teleLog.level, 'TELEMETRY');
  assert.equal(teleLog.targetCollection, 'telemetry_logs');

  const visLog = logger.visitor('merchant_portal_view', { role: 'merchant' });
  assert.equal(visLog.level, 'VISITOR');
  assert.equal(visLog.targetCollection, 'visitor_logs');

  const perfLog = logger.performance('settlement_calc_latency', 12);
  assert.equal(perfLog.level, 'PERF');

  assert.equal(logger.inMemoryBuffer.length, 6);
  assert.equal(logger.getRecentLogs(3).length, 3);

  logger.clearLogs();
  assert.equal(logger.inMemoryBuffer.length, 0);
});
