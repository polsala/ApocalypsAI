import { calculateBunkerBudget, ResourcePool } from '../src/index';

describe('Apocalypse Bunker Budgeting Utility', () => {
  // Mock rationale: Fixed offline test fixtures representing standard wasteland scenarios
  const ampleResources: ResourcePool = {
    waterLiters: 2000,
    cannedBeans: 3000,
    batteries: 100,
    sanityPoints: 1000
  };

  const scarceResources: ResourcePool = {
    waterLiters: 10,
    cannedBeans: 5,
    batteries: 1,
    sanityPoints: 10
  };

  test('calculates sufficient resources correctly', () => {
    const status = calculateBunkerBudget(ampleResources, 5, 10);
    expect(status.depleted).toBe(false);
    expect(status.survivors).toBe(5);
    expect(status.daysRemaining).toBe(10);
    expect(status.rationsPerDay.waterLiters).toBeGreaterThan(0);
  });

  test('detects resource depletion accurately', () => {
    const status = calculateBunkerBudget(scarceResources, 5, 10);
    expect(status.depleted).toBe(true);
  });

  test('throws error on invalid input parameters', () => {
    expect(() => calculateBunkerBudget(ampleResources, 0, 10)).toThrow(
      /Survivors and days must be positive/
    );
    expect(() => calculateBunkerBudget(ampleResources, 5, -3)).toThrow(
      /Survivors and days must be positive/
    );
  });
});
