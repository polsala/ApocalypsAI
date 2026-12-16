import { calculateBoilingTime, SoupRecipe } from '../src/soupTimer';

// Mock rationale: Testing standard bunker pressure and extreme radioactive scenarios without external dependencies

describe('Apocalypse Soup Timer', () => {
  test('calculates correct boiling time for normal wasteland conditions', () => {
    const recipe: SoupRecipe = {
      rationName: 'Dried Rat Jerky Soup',
      baseMinutes: 10,
      pressureAtm: 1.0,
      radiationSievertsPerHour: 0.5
    };

    const result = calculateBoilingTime(recipe);
    expect(result.adjustedMinutes).toBe(9.8);
    expect(result.safetyRating).toBe('SAFE');
  });

  test('flags toxic soup when radiation is extremely high', () => {
    const recipe: SoupRecipe = {
      rationName: 'Glowing Radroach Bisque',
      baseMinutes: 20,
      pressureAtm: 0.75,
      radiationSievertsPerHour: 12.0
    };

    const result = calculateBoilingTime(recipe);
    expect(result.safetyRating).toBe('TOXIC_SLUDGE');
    expect(result.warningMessage).toContain('Cherenkov radiation');
  });

  test('throws error on invalid atmospheric pressure', () => {
    const recipe: SoupRecipe = {
      rationName: 'Vacuum Void Gruel',
      baseMinutes: 5,
      pressureAtm: 0.0,
      radiationSievertsPerHour: 1.0
    };

    expect(() => calculateBoilingTime(recipe)).toThrow('Atmospheric pressure cannot be zero or negative.');
  });
});
