import { rollDice } from '../src/roller';

describe('Apocalypse Dice Roller', () => {
  test('rolls correctly with mock rng', () => {
    // Mock rationale: deterministic random values for testing
    let callCount = 0;
    const mockRng = () => {
      const values = [0.5, 0.9]; // gives rolls 4 and 6 on d6
      return values[callCount++];
    };

    const result = rollDice('2d6+2', mockRng);
    expect(result.notation).toBe('2d6+2');
    expect(result.rolls).toEqual([4, 6]);
    expect(result.modifier).toBe(2);
    expect(result.total).toBe(12);
  });

  test('throws on invalid notation', () => {
    expect(() => rollDice('invalid')).toThrow();
  });
});
