import { textToMorse, generateStaticTransmission } from '../src/App.jsx';

// Mock rationale: Testing pure utility functions in isolation without requiring DOM renderers

describe('Apocalyptic Signal Pulse Utility Tests', () => {
  test('converts plaintext to Morse code accurately', () => {
    const result = textToMorse('SOS');
    expect(result).toBe('... --- ...');
  });

  test('handles spaces and unknown characters gracefully', () => {
    const result = textToMorse('A B');
    expect(result).toBe('.- / -...');
  });

  test('generates deterministic static transmission messages based on frequency', () => {
    const msg1 = generateStaticTransmission(90.0);
    const msg2 = generateStaticTransmission(90.0);
    expect(msg1).toBe(msg2);
    expect(typeof msg1).toBe('string');
    expect(msg1.length).toBeGreaterThan(0);
  });
});
