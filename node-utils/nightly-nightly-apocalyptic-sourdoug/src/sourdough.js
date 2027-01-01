function calculateFermentation(tempCelsius, starterPercentage) {
  if (tempCelsius <= 0) {
    throw new Error("Freezing temperatures! Dough is in cryogenic stasis.");
  }
  
  // Base fermentation hours at 24C with 20% starter is ~6 hours
  const baseHours = 6.0;
  const tempFactor = 24.0 / tempCelsius;
  const starterFactor = 20.0 / starterPercentage;
  
  const bulkHours = parseFloat((baseHours * tempFactor * starterFactor).toFixed(1));
  
  const schedule = [];
  const intervals = Math.max(2, Math.floor(bulkHours / 1.5));
  for (let i = 1; i <= intervals; i++) {
    schedule.push({
      step: `Stretch and Fold #${i}`,
      hour: parseFloat(((bulkHours / intervals) * i).toFixed(1))
    });
  }

  return {
    ambientTempC: tempCelsius,
    starterPct: starterPercentage,
    totalBulkHours: bulkHours,
    schedule: schedule
  };
}

if (require.main === module) {
  const args = process.argv.slice(2);
  let temp = 24;
  let starter = 20;
  
  for (let i = 0; i < args.length; i++) {
    if (args[i] === '--temp' && args[i+1]) temp = parseFloat(args[i+1]);
    if (args[i] === '--starter-pct' && args[i+1]) starter = parseFloat(args[i+1]);
  }
  
  const result = calculateFermentation(temp, starter);
  console.log(JSON.stringify(result, null, 2));
}

module.exports = { calculateFermentation };
