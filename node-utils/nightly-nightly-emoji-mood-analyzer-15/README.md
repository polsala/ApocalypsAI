# nightly-emoji-mood-analyzer

A whimsical CLI tool that reads text from stdin and prints an emoji representing the overall mood.

## Installation

```sh
npm install -g .
```

## Usage

```sh
echo "I am so happy today!" | node src/index.js
# => 😊
```

## How it works

Simple keyword matching against predefined positive, negative, and angry word lists.

## Testing

```sh
npm test
```
