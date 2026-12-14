const readline = require('readline');

const COMPONENTS = [
  { name: 'Geiger Counter', unit: 'µSv/h', normal: [0.1, 0.5], spike: [12.4, 88.9] },
  { name: 'Oxygen Scrubber', unit: '%', normal: [98.0, 99.9], spike: [75.1, 82.3] },
  { name: 'Ration Vault Integrity', unit: '%', normal: [90.0, 100.0], spike: [42.0, 58.5] },
  { name: 'Solar Array Power', unit: 'kW', normal: [12.0, 25.4], spike: [0.0, 1.2] }
];

function getRandomInRange(min, max) {
  return (Math.random() * (max - min) + min).toFixed(1);
}

function generateStatus(mockRandom = Math.random) {
  return COMPONENTS.map(comp => {
    const isSpike = mockRandom() < 0.2;
    const [min, max] = isSpike ? comp.spike : comp.normal;
    const val = getRandomInRange(min, max);
    const status = isSpike ? '⚠️ CRITICAL' : '✅ STABLE';
    return `[${status}] ${comp.name}: ${val} ${comp.unit}`;
  });
}

if (require.main === module) {
  console.log('=== APOCALYPSAI BUNKER TELEMETRY ===');
  generateStatus().forEach(line => console.log(line));
}

module.exports = { generateStatus };
