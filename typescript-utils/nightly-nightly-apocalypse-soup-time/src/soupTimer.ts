export interface SoupRecipe {
  rationName: string;
  baseMinutes: number;
  pressureAtm: number;
  radiationSievertsPerHour: number;
}

export interface SoupResult {
  rationName: string;
  adjustedMinutes: number;
  safetyRating: 'SAFE' | 'GLOWING' | 'HAZARDOUS' | 'TOXIC_SLUDGE';
  warningMessage: string;
}

export function calculateBoilingTime(recipe: SoupRecipe): SoupResult {
  if (recipe.pressureAtm <= 0) {
    throw new Error('Atmospheric pressure cannot be zero or negative.');
  }

  // Lower pressure increases boiling time adjustment
  const pressureFactor = 1 / recipe.pressureAtm;
  // Radiation slightly speeds up cooking via micro-waves, but increases toxicity
  const radiationBonus = recipe.radiationSievertsPerHour * 0.05;
  
  const rawMinutes = (recipe.baseMinutes * pressureFactor) - radiationBonus;
  const adjustedMinutes = Math.max(1, Math.round(rawMinutes * 10) / 10);

  let safetyRating: SoupResult['safetyRating'] = 'SAFE';
  let warningMessage = 'Soup is edible and reasonably de-contaminated.';

  if (recipe.radiationSievertsPerHour > 10.0) {
    safetyRating = 'TOXIC_SLUDGE';
    warningMessage = 'CRITICAL: Soup emits blinding Cherenkov radiation. Do not ingest!';
  } else if (recipe.radiationSievertsPerHour > 5.0) {
    safetyRating = 'HAZARDOUS';
    warningMessage = 'WARNING: High radiation levels detected. Expect glowing side effects.';
  } else if (recipe.radiationSievertsPerHour > 2.0) {
    safetyRating = 'GLOWING';
    warningMessage = 'NOTICE: Mild luminescence detected. Safe if consumed with iodine pills.';
  }

  return {
    rationName: recipe.rationName,
    adjustedMinutes,
    safetyRating,
    warningMessage
  };
}
