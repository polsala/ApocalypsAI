#!/usr/bin/env node
const fs = require('fs');

const positive = ['happy','joy','love','great','awesome','fantastic','good','wonderful','excited','glad','delight','pleased','smile'];
const negative = ['sad','bad','terrible','awful','depressed','unhappy','down','gloom','sorrow','cry','crying','miserable'];
const angry = ['angry','mad','furious','irate','annoyed','hate','rage','outraged','upset','frustrated'];

function detectMood(text) {
  const lower = text.toLowerCase();
  let score = 0;
  for (const w of positive) if (lower.includes(w)) score += 1;
  for (const w of negative) if (lower.includes(w)) score -= 1;
  for (const w of angry) if (lower.includes(w)) score -= 2;
  if (score >= 2) return '😊';
  if (score <= -2) return '😠';
  if (score < 0) return '😢';
  return '😐';
}

function main() {
  let data = '';
  process.stdin.setEncoding('utf8');
  process.stdin.on('data', chunk => data += chunk);
  process.stdin.on('end', () => {
    const mood = detectMood(data.trim());
    console.log(mood);
  });
}

if (require.main === module) {
  main();
}

module.exports = { detectMood };
