export interface SurvivorProfile {
  id: string;
  name: string;
  activityLevel: 'scavenger' | 'guard' | 'dormant';
  targetCalories: number;
}

export interface RationSupply {
  totalCalories: number;
  vitaminRetentionRate: number; // percentage 0-100
  daysStored: number;
}

export function calculateDailyConsumption(survivors: SurvivorProfile[]): number {
  return survivors.reduce((acc, s) => {
    switch (s.activityLevel) {
      case 'scavenger': return acc + 2800;
      case 'guard': return acc + 2200;
      case 'dormant': return acc + 1600;
      default: return acc + 2000;
    }
  }, 0);
}

export function computeVitaminDegradation(initialRate: number, daysElapsed: number): number {
  // Exponential decay model for vitamins in sealed tins
  const decayConstant = 0.005;
  const remaining = initialRate * Math.exp(-decayConstant * daysElapsed);
  return Math.max(0, parseFloat(remaining.toFixed(2)));
}

export function estimateDaysRemaining(supply: RationSupply, survivors: SurvivorProfile[]): number {
  const dailyBurn = calculateDailyConsumption(survivors);
  if (dailyBurn <= 0) return Infinity;
  return Math.floor(supply.totalCalories / dailyBurn);
}
