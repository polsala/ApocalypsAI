/**
 * Self-contained offline tests for Apocalypse Pomodoro
 * # Mock rationale: Pure logic testing without blocking sleep timers.
 */

const assert = require('assert');
const { parseArgs, getSessionMessage, runSessionSimulation } = require('../src/pomodoro.js');

function testParseArgs() {
  const config = parseArgs(['--work=30', '--break=10']);
  assert.strictEqual(config.workMinutes, 30);
  assert.strictEqual(config.breakMinutes, 10);
  console.log('PASS: testParseArgs');
}

function testGetSessionMessage() {
  const msg = getSessionMessage('work', 0);
  assert.ok(typeof msg === 'string' && msg.length > 0);
  console.log('PASS: testGetSessionMessage');
}

function testRunSessionSimulation() {
  const log = runSessionSimulation(20, 5);
  assert.ok(log.length >= 3);
  assert.strictEqual(log[0], 'Starting survival cycle: 20m work / 5m break.');
  console.log('PASS: testRunSessionSimulation');
}

function runTests() {
  console.log('Running Apocalypse Pomodoro test suite...');
  testParseArgs();
  testGetSessionMessage();
  testRunSessionSimulation();
  console.log('ALL TESTS PASSED SUCCESSFULLY.');
}

runTests();
