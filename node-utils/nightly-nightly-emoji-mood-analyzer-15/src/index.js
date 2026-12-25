#!/usr/bin/env node
const fs = require('fs');

function analyzeMood(text) {
  const positives = ['love', 'happy', 'joy', 'awesome', 'great', 'good', 'fantastic', 'sunny'];
  const negatives = ['hate', 'sad', 'bad', 'terrible', 'awful', 'angry', 'rainy', 'depressed'];
  const words = text.toLowerCase().match(/\b\w+\b/g) || [];
  let pos = 0, neg = 0;
  for (const w of words) {
    if (positives.includes(w)) pos++;
    if (negatives.includes(w)) neg++;
  }
  if (pos > neg) return '😊';
  if (neg > pos) return '😢';
  return '😐';
}

// Read from stdin
let input = '';
process.stdin.setEncoding('utf8');
process.stdin.on('data', chunk => input += chunk);
process.stdin.on('end', () => {
  const mood = analyzeMood(input.trim());
  console.log(mood);
});
