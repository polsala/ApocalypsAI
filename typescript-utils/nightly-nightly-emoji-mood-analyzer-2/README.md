# nightly-emoji-mood-analyzer

A whimsical yet handy CLI utility that reads a short piece of text (e.g., a git commit message) and returns an emoji representing the overall mood.

## Install

```sh
npm install -g .
# or run with npx ts-node src/index.ts "Your text"
```

## Usage

```sh
npx ts-node src/index.ts "Fix typo in README"
# => 😊
```

Or pipe via stdin:

```sh
echo "Bug: crashes on startup" | npx ts-node src/index.ts
# => 😞
```

## How it works

The analyzer looks for a few keyword groups and maps them to emojis. It's intentionally simple and deterministic.

## License

MIT
