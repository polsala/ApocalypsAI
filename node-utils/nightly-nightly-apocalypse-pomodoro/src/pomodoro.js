function runPomodoro(workMin = 25, breakMin = 5, ticks = 5) {
  const log = [];
  log.push(`Initializing bunker timer... Work: ${workMin}m, Break: ${breakMin}m`);
  
  for (let i = 1; i <= ticks; i++) {
    log.push(`[Cycle ${i}] Geiger click: tick... click... (Radiation stable)`);
    if (i % 2 === 0) {
      log.push(`[Cycle ${i}] BREAK: Inhale clean air canister for ${breakMin} minutes.`);
    } else {
      log.push(`[Cycle ${i}] WORK: Reinforce shelter door and write codebase documentation.`);
    }
  }
  return log;
}

if (require.main === module) {
  const args = process.argv.slice(2);
  const work = parseInt(args[0], 10) || 25;
  const brk = parseInt(args[1], 10) || 5;
  const result = runPomodoro(work, brk);
  result.forEach(line => console.log(line));
}

module.exports = { runPomodoro };
