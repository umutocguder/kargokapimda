/**
 * Created by 11hopem (11 Hopem Software Ltd. Şti.)
 * Copyright (c) 2026 11hopem. All rights reserved.
 * Licensed under 11 Hopem Software Proprietary License.
 */

import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import { CatalogService } from '../src/services/catalogService.js';

describe('CatalogService Tests', () => {
  const service = new CatalogService();

  test('should return all products with try-at-door eligibility', () => {
    const products = service.getAllProducts();
    assert.ok(products.length >= 5);
    products.forEach(p => {
      assert.ok(p.id);
      assert.ok(p.title);
      assert.ok(p.price > 0);
      assert.strictEqual(p.isTryAtDoorEligible, true);
      assert.ok(p.variants.length > 0);
    });
  });

  test('should fetch single product by id', () => {
    const product = service.getProductById('prod-001');
    assert.ok(product);
    assert.strictEqual(product.title, 'Oversize Kaşmir Yün Kaban');
    assert.strictEqual(product.variants[0].size, 'S');
  });

  test('should return null for non-existent product', () => {
    const product = service.getProductById('prod-9999');
    assert.strictEqual(product, null);
  });

  test('should filter products by category', () => {
    const shoes = service.getByCategory('Ayakkabı');
    assert.ok(shoes.length >= 2);
    shoes.forEach(s => assert.strictEqual(s.category, 'Ayakkabı'));
  });

  test('should search products by keyword', () => {
    const results = service.search('bot');
    assert.ok(results.length >= 1);
    assert.ok(results.some(r => r.title.includes('Bot')));
  });

  test('should find valid product and variant pair', () => {
    const match = service.findVariant('prod-001', 'v-001-m');
    assert.ok(match);
    assert.strictEqual(match.product.id, 'prod-001');
    assert.strictEqual(match.variant.size, 'M');
    assert.strictEqual(match.variant.color, 'Camel');
  });
});
