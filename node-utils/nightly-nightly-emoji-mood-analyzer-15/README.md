# nightly-emoji-mood-analyzer

A whimsical CLI that reads a line of text from **stdin** and prints an emoji representing the overall mood. Uses a tiny built‑in sentiment word list, no external dependencies.

## Installation

```sh
npm install
```

## Usage

```sh
echo "I love sunny days" | node src/index.js
# => 😊
```

## How it works

The tool counts occurrences of positive and negative words. If positives > negatives → happy 😊, if negatives > positives → 😢, otherwise 😐.

## Tests

```sh
npm test
```
