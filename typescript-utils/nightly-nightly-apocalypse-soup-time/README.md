# Apocalypse Soup Timer

A type-safe TypeScript utility designed to calculate precise boiling times for wasteland rations, factoring in atmospheric pressure anomalies and ambient Geiger radiation levels.

## Usage

```typescript
import { calculateBoilingTime } from './src/soupTimer';

const recipe = {
  rationName: 'Mutant Mushroom Stew',
  baseMinutes: 15,
  pressureAtm: 0.85, // Lower pressure in ruined mountain bunkers
  radiationSievertsPerHour: 2.5
};

const result = calculateBoilingTime(recipe);
console.log(`Boil for ${result.adjustedMinutes} minutes. Safety rating: ${result.safetyRating}`);
```
