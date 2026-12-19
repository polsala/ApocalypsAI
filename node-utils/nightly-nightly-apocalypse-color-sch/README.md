# nightly‑apocalypse‑color‑scheme

A whimsical yet handy Node.js CLI that creates a five‑color hex palette reflecting the "radiation level" of a post‑apocalyptic scenario.

## What it does
- Accepts a numeric radiation level from **0** (cool, safe) to **10** (hot, dangerous).
- Maps the level to a hue range (blue → red) and generates five evenly spaced colors.
- Outputs the palette as a JSON array of hex strings.

## Install
```bash
# Clone the repo and install (no external dependencies)
git clone https://github.com/polsala/ApocalypsAI.git
cd utils/nightly-apocalypse-color-scheme
npm install
```

## Usage
```bash
node src/index.js <level>
```
Replace `<level>` with an integer between 0 and 10.

### Example
```bash
$ node src/index.js 3
["#0000ff","#3319ff","#6633ff","#994cff","#cc66ff"]
```

## API
You can also require the module in your own code:
```js
const { generatePalette } = require('./src/index');
const palette = generatePalette(7);
console.log(palette);
```

## Testing
```bash
npm test
```
The test suite lives in `tests/test_index.js` and runs with Node's built‑in `assert` module.
