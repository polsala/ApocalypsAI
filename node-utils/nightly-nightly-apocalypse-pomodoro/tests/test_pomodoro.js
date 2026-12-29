const assert = require('assert');
const { runPomodoro } = require('../src/pomodoro');

console.log('Running Apocalypse Pomodoro tests...');

// Mock rationale: test deterministic output without waiting for real-world intervals
const mockLogs = runPomodoro(25, 5, 4);

assert.strictEqual(mockLogs.length, 5);
assert.ok(mockLogs[0].includes('Initializing bunker timer'));
assert.ok(mockLogs[1].includes('WORK'));
assert.ok(mockLogs[2].includes('BREAK'));

console.log('All tests passed successfully!');
