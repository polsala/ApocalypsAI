const assert = require('assert');
const { runTimer, getSurvivalQuote } = require('../src/pomodoro.js');

// Mock rationale: Testing timer logic deterministically without sleeping or waiting in real time
console.log('Running tests for Apocalypse Pomodoro...');

// Test 1: Quote retrieval
const quote = getSurvivalQuote(0);
assert.strictEqual(typeof quote, 'string');
assert.ok(quote.length > 0);
console.log('✓ Quote retrieval test passed');

// Test 2: Work timer execution
const workResult = runTimer('work', 20);
assert.strictEqual(workResult.mode, 'work');
assert.strictEqual(workResult.durationMinutes, 20);
assert.strictEqual(workResult.durationSec, 1200);
assert.strictEqual(workResult.status, 'completed');
assert.strictEqual(workResult.quote, null);
console.log('✓ Work timer test passed');

// Test 3: Rest timer execution with quote
const restResult = runTimer('rest', 5, 1);
assert.strictEqual(restResult.mode, 'rest');
assert.strictEqual(restResult.durationMinutes, 5);
assert.strictEqual(restResult.durationSec, 300);
assert.strictEqual(restResult.status, 'completed');
assert.strictEqual(restResult.quote, "A stitch in time saves nine rad-roach bites.");
console.log('✓ Rest timer test passed');

console.log('All apocalypse pomodoro tests passed successfully!');
