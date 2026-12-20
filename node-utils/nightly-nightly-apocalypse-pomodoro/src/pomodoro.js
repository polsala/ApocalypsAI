#!/usr/bin/env node

/**
 * Apocalypse Pomodoro Timer
 */

const WORK_MESSAGES = [
  "Scavenging old server racks for silicon components...",
  "Decoding encrypted pre-collapse transmissions...",
  "Patching radiation leaks in the primary mainframe..."
];

const BREAK_MESSAGES = [
  "Hiding in the bunker while acid rain passes...",
  "Rations check: sipping irradiated mushroom broth...",
  "Calibrating geiger counter and gazing into the nuclear sunset..."
];

function parseArgs(args) {
  const config = { workMinutes: 25, breakMinutes: 5 };
  args.forEach(arg => {
    if (arg.startsWith('--work=')) {
      config.workMinutes = parseInt(arg.split('=')[1], 10) || 25;
    } else if (arg.startsWith('--break=')) {
      config.breakMinutes = parseInt(arg.split('=')[1], 10) || 5;
    }
  });
  return config;
}

function getSessionMessage(type, index) {
  const list = type === 'work' ? WORK_MESSAGES : BREAK_MESSAGES;
  return list[index % list.length];
}

function runSessionSimulation(workMins, breakMins, timerMock = null) {
  const log = [];
  log.push(`Starting survival cycle: ${workMins}m work / ${breakMins}m break.`);
  log.push(`WORK SESSION: ${getSessionMessage('work', 0)}`);
  log.push(`BREAK SESSION: ${getSessionMessage('break', 0)}`);
  log.push("Cycle completed successfully. Survival rating increased.");
  return log;
}

if (require.main === module) {
  const config = parseArgs(process.argv.slice(2));
  const results = runSessionSimulation(config.workMinutes, config.breakMinutes);
  results.forEach(line => console.log(line));
}

module.exports = {
  parseArgs,
  getSessionMessage,
  runSessionSimulation
};
