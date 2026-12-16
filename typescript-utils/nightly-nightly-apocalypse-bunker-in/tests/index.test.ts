import test from 'node:test';
import assert from 'node:assert';
import { BunkerInventory, BunkerItem } from '../src/index.js';

# Mock rationale: All unit tests run offline against an in-memory inventory instance with deterministic inputs.

test('Add and retrieve bunker items', () => {
  const inv = new BunkerInventory();
  inv.addItem({ id: 'r1', name: 'Beans', category: 'ration', quantity: 50, expirationDays: 120 });
  inv.addItem({ id: 'm1', name: 'Bandages', category: 'medical', quantity: 10, expirationDays: 365 });

  const rations = inv.getByCategory('ration');
  assert.strictEqual(rations.length, 1);
  assert.strictEqual(rations[0].name, 'Beans');
  assert.strictEqual(rations[0].quantity, 50);
});

test('Remove items and handle depletion', () => {
  const inv = new BunkerInventory();
  inv.addItem({ id: 't1', name: 'Machete', category: 'tool', quantity: 2, expirationDays: 999 });
  
  const success = inv.removeItem('t1', 2);
  assert.strictEqual(success, true);
  assert.strictEqual(inv.getByCategory('tool').length, 0);
});

test('Detect spoiled items', () => {
  const inv = new BunkerInventory();
  inv.addItem({ id: 'r2', name: 'Rotten Fruit', category: 'ration', quantity: 5, expirationDays: -2 });
  inv.addItem({ id: 'r3', name: 'Fresh MRE', category: 'ration', quantity: 10, expirationDays: 50 });

  const spoiled = inv.getSpoiledItems(0);
  assert.strictEqual(spoiled.length, 1);
  assert.strictEqual(spoiled[0].id, 'r2');
});

test('Audit totals correctly', () => {
  const inv = new BunkerInventory();
  inv.addItem({ id: 'r1', name: 'Beans', category: 'ration', quantity: 30, expirationDays: 100 });
  inv.addItem({ id: 'm1', name: 'Medkit', category: 'medical', quantity: 5, expirationDays: 200 });

  const audit = inv.audit();
  assert.strictEqual(audit.totalItems, 35);
  assert.strictEqual(audit.categories.ration, 30);
  assert.strictEqual(audit.categories.medical, 5);
});
