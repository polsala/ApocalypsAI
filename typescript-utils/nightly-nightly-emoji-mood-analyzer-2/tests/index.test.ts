import { analyzeMood } from '../src/index';
import assert from 'assert';

// Mock rationale: deterministic keyword matching ensures stable results

assert.strictEqual(analyzeMood('Fix typo in docs'), '😊', 'happy keywords should yield 😊');
assert.strictEqual(analyzeMood('Bug: crashes on startup'), '😞', 'sad keywords should yield 😞');
assert.strictEqual(analyzeMood('Remove deprecated function'), '😐', 'neutral keywords should yield 😐');
assert.strictEqual(analyzeMood('Add new authentication feature'), '😃', 'excited keywords should yield 😃');
assert.strictEqual(analyzeMood('Refactor code base'), '😊', 'multiple happy keywords still 😊');
assert.strictEqual(analyzeMood('Random text without keywords'), '🤔', 'fallback emoji should be 🤔');

console.log('All tests passed');
