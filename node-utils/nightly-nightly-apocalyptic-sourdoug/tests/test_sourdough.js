const assert = require('assert');
const { calculateFermentation } = require('../src/sourdough.js');

// Mock rationale: Deterministic offline unit tests verifying calculation logic across varied temperatures
function runTests() {
  console.log('Running Apocalyptic Sourdough Timer tests...');
  
  // Test normal bunker temperature (24C)
  const standard = calculateFermentation(24, 20);
  assert.strictEqual(standard.totalBulkHours, 6.0, 'Standard time should be 6 hours');
  assert.ok(standard.schedule.length > 0, 'Should generate schedule');
  
  // Test cooler vault temperature (12C) - should take longer
  const cold = calculateFermentation(12, 20);
  assert.strictEqual(cold.totalBulkHours, 12.0, 'Colder temp should double fermentation time');
  
  // Test freezing exception
  let errorThrown = false;
  try {
    calculateFermentation(-2, 20);
  } catch (e) {
    errorThrown = true;
  }
  assert.strictEqual(errorThrown, true, 'Should throw error at freezing temperatures');
  
  console.log('All sourdough tests passed successfully!');
}

runTests();
