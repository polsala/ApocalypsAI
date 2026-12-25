const assert = require('assert');
const { generatePalette } = require('../src/index');

// Mock rationale: No external services are called; the algorithm is pure.

// Test that the function returns exactly 5 colors
const paletteZero = generatePalette(0);
assert.strictEqual(paletteZero.length, 5, 'Palette should contain 5 colors');

// Level 0 should start with pure blue (#0000ff)
assert.strictEqual(paletteZero[0], '#0000ff', 'Level 0 first color should be blue');

// Level 10 should start with pure red (#ff0000)
const paletteTen = generatePalette(10);
assert.strictEqual(paletteTen[0], '#ff0000', 'Level 10 first color should be red');

// Ensure clamping works – negative values behave like 0
const paletteNeg = generatePalette(-5);
assert.deepStrictEqual(paletteNeg, paletteZero, 'Negative level should be clamped to 0');

// Ensure clamping works – values >10 behave like 10
const paletteHigh = generatePalette(42);
assert.deepStrictEqual(paletteHigh, paletteTen, 'Level >10 should be clamped to 10');

console.log('All tests passed.');
