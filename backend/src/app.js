/**
 * Created by 11hopem (11 Hopem Software Ltd. Şti.)
 * Copyright (c) 2026 11hopem. All rights reserved.
 * Licensed under 11 Hopem Software Proprietary License.
 */

import http from 'node:http';
import { CatalogService } from './services/catalogService.js';
import { PaymentService } from './services/paymentService.js';
import { CourierService } from './services/courierService.js';
import { TrySessionService } from './services/trySessionService.js';
import { BackupService } from './services/backupService.js';

export function createApp() {
  const catalogService = new CatalogService();
  const paymentService = new PaymentService();
  const courierService = new CourierService();
  const trySessionService = new TrySessionService(catalogService, paymentService, courierService);
  const backupService = new BackupService(catalogService, trySessionService);

  // Autonomous pre-run backup
  try {
    backupService.createBackup();
  } catch (e) {
    console.warn('[Auto-Backup Warning]', e.message);
  }

  const server = http.createServer(async (req, res) => {
    // Enable CORS
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS, PUT, DELETE');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

    if (req.method === 'OPTIONS') {
      res.writeHead(204);
      res.end();
      return;
    }

    const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
    const pathname = url.pathname;

    const sendJson = (statusCode, data) => {
      res.writeHead(statusCode, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify(data));
    };

    const parseBody = () => {
      return new Promise((resolve, reject) => {
        let body = '';
        req.on('data', chunk => {
          body += chunk.toString();
        });
        req.on('end', () => {
          if (!body) {
            resolve({});
            return;
          }
          try {
            resolve(JSON.parse(body));
          } catch (err) {
            reject(new Error('Invalid JSON payload'));
          }
        });
        req.on('error', reject);
      });
    };

    try {
      // Health Check
      if (req.method === 'GET' && (pathname === '/health' || pathname === '/api/health')) {
        return sendJson(200, {
          status: 'ok',
          service: 'Kargo Kapimda Core Backend API',
          version: '1.0.0',
          timestamp: new Date().toISOString()
        });
      }

      // Catalog List / Search
      if (req.method === 'GET' && pathname === '/api/catalog') {
        const category = url.searchParams.get('category');
        const query = url.searchParams.get('q');
        let results = catalogService.getAllProducts();

        if (category) {
          results = catalogService.getByCategory(category);
        }
        if (query) {
          results = catalogService.search(query);
        }

        return sendJson(200, {
          count: results.length,
          products: results
        });
      }

      // Single Product Details
      if (req.method === 'GET' && pathname.startsWith('/api/catalog/')) {
        const id = pathname.replace('/api/catalog/', '');
        const product = catalogService.getProductById(id);
        if (!product) {
          return sendJson(404, { error: 'Product not found' });
        }
        return sendJson(200, { product });
      }

      // Create Try-At-Door Session
      if (req.method === 'POST' && pathname === '/api/sessions/create') {
        const payload = await parseBody();
        const session = trySessionService.createSession(payload);
        return sendJson(201, {
          success: true,
          message: 'Kapında Deneme oturumu başarıyla oluşturuldu.',
          session
        });
      }

      // Get Session by ID
      if (req.method === 'GET' && pathname.startsWith('/api/sessions/')) {
        const id = pathname.replace('/api/sessions/', '');
        const session = trySessionService.getSession(id);
        if (!session) {
          return sendJson(404, { error: 'Session not found' });
        }
        return sendJson(200, { session });
      }

      // Courier Arrived at Door (Start Fitting Session)
      if (req.method === 'POST' && pathname.includes('/arrive')) {
        const parts = pathname.split('/');
        const id = parts[3]; // /api/sessions/:id/arrive
        const { otp } = await parseBody();
        const session = trySessionService.courierArrived(id, otp);
        return sendJson(200, {
          success: true,
          message: 'Kurye kapıya vardı. 15 dakikalık deneme süreniz başladı!',
          session
        });
      }

      // Settle Session (Customer decides kept vs returned)
      if (req.method === 'POST' && pathname.includes('/settle')) {
        const parts = pathname.split('/');
        const id = parts[3]; // /api/sessions/:id/settle
        const { keptVariantIds } = await parseBody();
        const session = trySessionService.settleSession(id, keptVariantIds || []);
        return sendJson(200, {
          success: true,
          message: 'Kapıda alışveriş tamamlandı. Sadece aldıklarınız kartınızdan tahsil edildi.',
          session
        });
      }

      // 404 Route
      return sendJson(404, { error: `Cannot ${req.method} ${pathname}` });
    } catch (err) {
      return sendJson(400, {
        error: err.message || 'Internal Server Error'
      });
    }
  });

  return { server, catalogService, paymentService, courierService, trySessionService, backupService };
}

