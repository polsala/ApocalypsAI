Nightly Ruin Decoder
\nA whimsical utility that restores messages from the ruins of a post‑apocalyptic world. The encoding scheme works per‑word: first the word is reversed, then each vowel is replaced with a digit (a→4, e→3, i→1, o→0, u→7). This tool reverses that process.
\nInstallation\n\nThe utility is written in TypeScript and runs with ts-node. Ensure you have Node.js (>=14) installed.
\n1. Clone the repository or copy the utility folder.
2. Install TypeScript and ts-node globally (or locally) if not already present:
   npm install -g typescript ts-node
3. Navigate to the utility directory and install any dev dependencies (none required for the core tool).
\nUsage\n\nRun the decoder with a quoted encoded message:
   npx ts-node src/index.ts "3h0 7h3 5h4d0w"
The above example will output:
   the shado
\nYou can also import the function in your own TypeScript code:
   import { decodeRuinMessage } from "./src/index";
   const original = decodeRuinMessage(encodedString);
\nTesting\n\nRun the bundled tests with ts-node:
   npx ts-node tests/test_main.ts
The test suite verifies that encoding followed by decoding returns the original text.
