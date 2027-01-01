const readline = require('readline');

const SURVIVAL_TIPS = [
  "Check your water filters.",
  "Calibrate the Geiger counter.",
  "Stretch your legs before mutant hounds arrive.",
  "Breathe in filtered air; breathe out despair.",
  "Backup your code to magnetic tape stored in a Faraday cage."
];

function getRandomTip() {
  return SURVIVAL_TIPS[Math.floor(Math.random() * SURVIVAL_TIPS.length)];
}

class ApocalypseTimer {
  constructor(workMinutes = 25, breakMinutes = 5) {
    this.workMs = workMinutes * 60 * 1000;
    this.breakMs = breakMinutes * 60 * 1000;
  }

  formatTime(ms) {
    const totalSec = Math.floor(ms / 1000);
    const m = Math.floor(totalSec / 60);
    const s = totalSec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  getWorkPrompt() {
    return `[WORK SPRINT] Time remaining: `;
  }

  getBreakPrompt() {
    return `[WASTELAND BREAK] Tip: ${getRandomTip()} - Time remaining: `;
  }
}

if (require.main === module) {
  const timer = new ApocalypseTimer();
  console.log("Initializing Apocalypse Pomodoro Timer...");
  console.log(`Work sprint configured for 25m. Tip: ${getRandomTip()}`);
}

module.exports = { ApocalypseTimer, getRandomTip };
