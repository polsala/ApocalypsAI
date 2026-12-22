const assert = require('assert');
const { simulatePing, runDiagnostic } = require('../src/index.js');

console.log("Running tests for Apocalypse Ping...");

// Mock rationale: Use a deterministic pseudo-random number generator to ensure offline and predictable test outcomes
const mockRandom = () => 0.5;

const testStation = { name: "Test-Bunker", host: "127.0.0.1", baseLatency: 20 };
const result = simulatePing(testStation, mockRandom);

assert.strictEqual(result.name, "Test-Bunker");
assert.strictEqual(result.host, "127.0.0.1");
assert.strictEqual(result.latency, 35); // 20 + floor(0.5 * 30)
assert.strictEqual(result.status, "ONLINE");

const diagnosticResults = runDiagnostic([testStation], mockRandom);
assert.strictEqual(diagnosticResults.length, 1);
assert.strictEqual(diagnosticResults[0].status, "ONLINE");

console.log("All tests passed successfully!");
