const assert = require('assert');
const ApocalypsePomodoro = require('../src/pomodoro');

async function runTests() {
    console.log('Running Apocalypse Pomodoro Tests...');

    // Mock rationale: We mock the wait timer to immediately resolve during tests
    // so tests run instantly without blocking.
    const instantTimer = () => Promise.resolve();

    const pomodoro = new ApocalypsePomodoro(1, 1, 2);
    
    let executed = false;
    try {
        await pomodoro.start(true, instantTimer);
        executed = true;
    } catch (err) {
        console.error('Test failed with error:', err);
        process.exit(1);
    }

    assert.strictEqual(executed, true, 'Pomodoro cycles should complete successfully');
    console.log('All tests passed successfully!');
}

runTests();
