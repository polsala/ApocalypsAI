const assert = require('assert');
const { generateSvg } = require('../src/index');

// Mock rationale: Unit testing pure SVG rendering function without IO side effects
function testGenerateSvg() {
  const svg = generateSvg('Catastrophic');
  assert.ok(svg.includes('Catastrophic'), 'SVG should contain the threat level');
  assert.ok(svg.includes('#b60205'), 'SVG should use the correct color for catastrophic level');
  console.log('All tests passed successfully!');
}

testGenerateSvg();
