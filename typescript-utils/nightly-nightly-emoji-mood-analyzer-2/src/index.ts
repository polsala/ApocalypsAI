#!/usr/bin/env node
import { readFileSync } from 'fs';

export function analyzeMood(text: string): string {
  const lower = text.toLowerCase();
  const happy = ['fix', 'refactor', 'improve', 'update', 'optimize'];
  const sad = ['bug', 'fail', 'error', 'crash', 'broken'];
  const neutral = ['remove', 'delete', 'deprecate', 'cleanup'];
  const excited = ['add', 'implement', 'feature', 'create', 'introduce'];

  if (happy.some(w => lower.includes(w))) return '😊';
  if (sad.some(w => lower.includes(w))) return '😞';
  if (neutral.some(w => lower.includes(w))) return '😐';
  if (excited.some(w => lower.includes(w))) return '😃';
  return '🤔';
}

// CLI handling
if (require.main === module) {
  // If there is a pipe, read from stdin
  const stdin = process.stdin;
  let data = '';
  if (!process.stdin.isTTY) {
    stdin.setEncoding('utf8');
    stdin.on('data', chunk => data += chunk);
    stdin.on('end', () => {
      const input = data.trim() || process.argv[2] || '';
      console.log(analyzeMood(input));
    });
  } else {
    const input = process.argv[2] || '';
    console.log(analyzeMood(input));
  }
}
