const readline = require('readline');

const SURVIVAL_QUOTES = [
  "Hydrate or diedrate, keep grinding.",
  "A stitch in time saves nine rad-roach bites.",
  "Focus now, scavenge later.",
  "Even in the ashes, productivity shines."
];

function getSurvivalQuote(index = 0) {
  return SURVIVAL_QUOTES[index % SURVIVAL_QUOTES.length];
}

function runTimer(mode = 'work', durationMinutes = 25, quoteIndex = 0) {
  const durationSec = durationMinutes * 60;
  console.log(`[APOCALYPSE POMODORO] Mode: ${mode.toUpperCase()} for ${durationMinutes} minutes.`);
  
  if (mode === 'rest') {
    console.log(`Survivor Advice: "${getSurvivalQuote(quoteIndex)}"`);
  }

  return {
    mode,
    durationMinutes,
    durationSec,
    status: 'completed',
    quote: mode === 'rest' ? getSurvivalQuote(quoteIndex) : null
  };
}

if (require.main === module) {
  const args = process.argv.slice(2);
  const mode = args[0] || 'work';
  const duration = parseInt(args[1], 10) || 25;
  runTimer(mode, duration);
}

module.exports = { runTimer, getSurvivalQuote };
