import test from 'node:test';
import assert from 'node:assert';
import { 
  calculateDailyConsumption, 
  computeVitaminDegradation, 
  estimateDaysRemaining,
  SurvivorProfile,
  RationSupply 
} from '../src/rationCalculator.ts';

// Mock rationale: Use static mock survivor profiles and supply data for reproducible offline tests
const mockSurvivors: SurvivorProfile[] = [
  { id: '1', name: 'Max', activityLevel: 'scavenger', targetCalories: 2800 },
  { id: '2', name: 'Furiosa', activityLevel: 'guard', targetCalories: 2200 }
];

test('calculateDailyConsumption computes correct aggregate burn', () => {
  const burn = calculateDailyConsumption(mockSurvivors);
  assert.strictEqual(burn, 5000);
});

test('computeVitaminDegradation decreases over time correctly', () => {
  const initial = 100;
  const after10Days = computeVitaminDegradation(initial, 10);
  assert.ok(after10Days < 100);
  assert.ok(after10Days > 90);
});

test('estimateDaysRemaining calculates correct runway', () => {
  const supply: RationSupply = {
    totalCalories: 50000,
    vitaminRetentionRate: 95,
    daysStored: 5
  };
  const days = estimateDaysRemaining(supply, mockSurvivors);
  assert.strictEqual(days, 10);
});
