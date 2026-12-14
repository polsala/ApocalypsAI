const assert = require('assert');
const { generateStatus } = require('../src/index.js');

// Mock rationale: Mock Math.random to return predictable values for deterministic testing
const mockRandomSequence = [0.1, 0.5, 0.1, 0.1];
let callIndex = 0;
const fakeRandom = () => mockRandomSequence[callIndex++ % mockRandomSequence.length];

console.log('Running tests for nightly-apoc-status-ticker...');

const statuses = generateStatus(fakeRandom);
assert.strictEqual(Array.isArray(statuses), true, 'Status output should be an array');
assert.strictEqual(statuses.length, 4, 'Should generate status for exactly 4 components');
assert.ok(statuses[0].includes('Geiger Counter'), 'First component should be Geiger Counter');

console.log('All tests passed successfully!');
