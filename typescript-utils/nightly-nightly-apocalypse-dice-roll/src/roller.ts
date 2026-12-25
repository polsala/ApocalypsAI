export interface RollResult {
  notation: string;
  rolls: number[];
  modifier: number;
  total: number;
  fateInterpretation: string;
}

export function rollDice(notation: string, rng: () => number = Math.random): RollResult {
  const regex = /^(\d+)d(\d+)([+-]\d+)?$/;
  const match = notation.match(regex);
  if (!match) {
    throw new Error(`Invalid dice notation: ${notation}`);
  }

  const count = parseInt(match[1], 10);
  const sides = parseInt(match[2], 10);
  const modifier = match[3] ? parseInt(match[3], 10) : 0;

  const rolls: number[] = [];
  for (let i = 0; i < count; i++) {
    rolls.push(Math.floor(rng() * sides) + 1);
  }

  const sum = rolls.reduce((a, b) => a + b, 0);
  const total = sum + modifier;

  let fateInterpretation = "The wasteland remains silent.";
  if (total >= sides * count + modifier) {
    fateInterpretation = "Critical Radiance! A miraculous find in the ruins.";
  } else if (total <= count + modifier) {
    fateInterpretation = "Nuclear Zero! Dust and misfortune.";
  }

  return {
    notation,
    rolls,
    modifier,
    total,
    fateInterpretation
  };
}
