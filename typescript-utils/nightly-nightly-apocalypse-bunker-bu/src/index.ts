export interface ResourcePool {
  waterLiters: number;
  cannedBeans: number;
  batteries: number;
  sanityPoints: number;
}

export interface BunkerStatus {
  survivors: number;
  daysRemaining: number;
  depleted: boolean;
  rationsPerDay: ResourcePool;
}

export function calculateBunkerBudget(initial: ResourcePool, survivors: number, days: number): BunkerStatus {
  if (survivors <= 0 || days <= 0) {
    throw new Error("Survivors and days must be positive values.");
  }

  const totalWaterNeeded = survivors * days * 2; // 2L per survivor per day
  const totalBeansNeeded = survivors * days * 3; // 3 cans per survivor per day
  const totalBatteriesNeeded = Math.ceil(days / 10) * survivors;
  const totalSanityLoss = survivors * days * 1.5;

  const depleted =
    initial.waterLiters < totalWaterNeeded ||
    initial.cannedBeans < totalBeansNeeded ||
    initial.batteries < totalBatteriesNeeded ||
    initial.sanityPoints < totalSanityLoss;

  return {
    survivors,
    daysRemaining: days,
    depleted,
    rationsPerDay: {
      waterLiters: Number((initial.waterLiters / (survivors * days)).toFixed(2)),
      cannedBeans: Number((initial.cannedBeans / (survivors * days)).toFixed(2)),
      batteries: Number((initial.batteries / days).toFixed(2)),
      sanityPoints: Number((initial.sanityPoints / (survivors * days)).toFixed(2))
    }
  };
}

if (require.main === module) {
  const startingResources: ResourcePool = {
    waterLiters: 500,
    cannedBeans: 800,
    batteries: 50,
    sanityPoints: 300
  };
  const status = calculateBunkerBudget(startingResources, 10, 30);
  console.log("Bunker Status Audit:", JSON.stringify(status, null, 2));
}
