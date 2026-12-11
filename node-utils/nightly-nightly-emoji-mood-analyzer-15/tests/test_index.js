const assert = require('assert');
const { detectMood } = require('../src/index');

function testCase(input, expected) {
  const result = detectMood(input);
  assert.strictEqual(result, expected, `Input: "${input}"`);
}

testCase('I am very happy and excited', '😊');
testCase('This is terrible and sad', '😢');
testCase('I am angry and frustrated', '😠');
testCase('Just an ordinary day', '😐');

console.log('All tests passed');
