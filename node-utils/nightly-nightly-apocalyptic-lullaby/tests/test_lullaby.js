const assert = require('assert');
const { generateLullaby, verses } = require('../src/lullaby.js');

// Mock rationale: testing deterministic selection using mocked Math.random
const originalRandom = Math.random;
Math.random = () => 0;

try {
  const firstLullaby = generateLullaby();
  assert.strictEqual(firstLullaby, verses[0], 'Should return the first lullaby when random is 0');
  console.log('Test 1 passed: deterministic lullaby generation works.');
} finally {
  Math.random = originalRandom;
}

const anyLullaby = generateLullaby();
assert.ok(typeof anyLullaby === 'string' && anyLullaby.length > 0, 'Should return a non-empty string');
console.log('Test 2 passed: random lullaby is valid.');

console.log('All tests passed successfully!');
