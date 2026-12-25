const fs = require('fs');
const path = require('path');

function generateSvg(threatLevel) {
  const colors = {
    'Low': '#4c1',
    'Moderate': '#dfb317',
    'High': '#e05d44',
    'Catastrophic': '#b60205'
  };
  const color = colors[threatLevel] || '#9f9f9f';

  return `<svg xmlns="http://www.w3.org/2000/svg" width="150" height="20">
  <linearGradient id="b" x2="0" y2="100%">
    <stop offset="0" stop-color="#bbb" stop-opacity=".1"/>
    <stop offset="1" stop-opacity=".1"/>
  </linearGradient>
  <mask id="a">
    <rect width="150" height="20" rx="3" fill="#fff"/>
  </mask>
  <g mask="url(#a)">
    <path fill="#555" d="M0 0h90v20H0z"/>
    <path fill="${color}" d="M90 0h60v20H90z"/>
    <path fill="url(#b)" d="M0 0h150v20H0z"/>
  </g>
  <g fill="#fff" text-anchor="middle" font-family="DejaVu Sans,Verdana,Geneva,sans-serif" font-size="11">
    <text x="45" y="15" fill="#010101" fill-opacity=".3">apocalypse</text>
    <text x="45" y="14">apocalypse</text>
    <text x="120" y="15" fill="#010101" fill-opacity=".3">${threatLevel}</text>
    <text x="120" y="14">${threatLevel}</text>
  </g>
</svg>`;
}

function run() {
  const threatLevel = process.env.INPUT_THREAT_LEVEL || 'Moderate';
  const outputPath = process.env.INPUT_OUTPUT_PATH || 'apocalypse-status.svg';

  const svgContent = generateSvg(threatLevel);
  fs.mkdirSync(path.dirname(outputPath), { recursive: true });
  fs.writeFileSync(outputPath, svgContent, 'utf8');
  console.log(`Successfully generated apocalypse badge at ${outputPath} with threat level: ${threatLevel}`);
}

if (require.main === module) {
  run();
}

module.exports = { generateSvg };
