const assert = require('assert');
const { ApocalypseTimer, getRandomTip } = require('../src/index.js');

# Mock rationale: We test timer calculations and string formatting deterministically without real timers or sleep delays.

console.log("Running tests for Apocalypse Pomodoro...");

const timer = new ApocalypseTimer(25, 5);
assert.strictEqual(timer.workMs, 25 * 60 * 1000, "Work milliseconds should match 25 minutes");
assert.strictEqual(timer.breakMs, 5 * 60 * 1000, "Break milliseconds should match 5 minutes");

const formatted = timer.formatTime(125000);
assert.strictEqual(formatted, "02:05", "Time formatting should correctly format 125000ms to 02:05");

const tip = getRandomTip();
assert.strictEqual(typeof tip, 'string', "Survival tip should be a string");
assert.ok(tip.length > 0, "Survival tip should not be empty");

console.log("All Apocalypse Pomodoro tests passed successfully!");
