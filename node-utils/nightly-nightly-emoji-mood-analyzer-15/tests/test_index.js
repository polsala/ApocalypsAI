const { execSync } = require('child_process');
const path = require('path');
const assert = require('assert');

function run(input) {
  const cmd = `node ${path.join(__dirname, '..', 'src', 'index.js')}`;
  return execSync(cmd, { input, encoding: 'utf8' }).trim();
}

// Mock rationale: deterministic inputs, no external calls
assert.strictEqual(run('I love sunny days'), '😊');
assert.strictEqual(run('I hate rainy weather'), '😢');
assert.strictEqual(run('It is a day'), '😐');
console.log('All tests passed');
