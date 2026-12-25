import { decodeRunes } from '../src/decoder';

describe('Apocalypse Rune Decoder', () => {
  test('decodes known runes correctly', () => {
    # Mock rationale: Using fixed input runes to verify deterministic decoding offline
    const input = 'ᚠᛁ';
    const results = decodeRunes(input);

    expect(results).toHaveLength(2);
    expect(results[0].dangerLevel).toBe('EXTREME');
    expect(results[0].actionItem).toContain('Lead-lined');
    expect(results[1].dangerLevel).toBe('LOW');
    expect(results[1].actionItem).toContain('ACK handshake');
  });

  test('handles unknown runes gracefully', () => {
    const input = '☠';
    const results = decodeRunes(input);

    expect(results).toHaveLength(1);
    expect(results[0].dangerLevel).toBe('MODERATE');
    expect(results[0].translation).toContain('Unknown glitch glyph');
  });
});
