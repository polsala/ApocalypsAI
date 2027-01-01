#!/usr/bin/env node

const readline = require('readline');

class ApocalypsePomodoro {
    constructor(workMins = 25, breakMins = 5, cycles = 4) {
        this.workMs = workMins * 60 * 1000;
        this.breakMs = breakMins * 60 * 1000;
        this.cycles = cycles;
    }

    async runCycle(cycleNum, isTest = false, mockTimer = null) {
        console.log(`[BUNKER TIMER] Starting Work Cycle ${cycleNum}/${this.cycles}. Stay alert!`);
        if (!isTest) {
            await this.wait(this.workMs, mockTimer);
        }

        console.log(`[BUNKER TIMER] Work session complete! Take a radioactive break.`);
        if (!isTest && cycleNum < this.cycles) {
            await this.wait(this.breakMs, mockTimer);
        }
    }

    wait(ms, mockTimer) {
        if (mockTimer) return mockTimer(ms);
        return new Promise(resolve => setTimeout(resolve, ms));
    }

    async start(isTest = false, mockTimer = null) {
        for (let i = 1; i <= this.cycles; i++) {
            await this.runCycle(i, isTest, mockTimer);
        }
        console.log('[BUNKER TIMER] All cycles complete. Another hour survived in the wasteland!');
    }
}

if (require.main === module) {
    const args = process.argv.slice(2);
    const work = parseInt(args[0]) || 25;
    const brk = parseInt(args[1]) || 5;
    const cycles = parseInt(args[2]) || 2;

    const timer = new ApocalypsePomodoro(work, brk, cycles);
    timer.start().catch(err => console.error('Timer failed:', err));
}

module.exports = ApocalypsePomodoro;
