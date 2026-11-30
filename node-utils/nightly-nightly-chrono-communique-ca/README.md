# Nightly Chrono-Communique Capsule

## Overview

The `nightly-chrono-communique-capsule` is a whimsical-yet-useful Node.js CLI utility designed to encapsulate messages securely for future retrieval. Think of it as a digital 'message in a bottle' that you can send to your future self, a colleague, or simply store for a later date. It encrypts your message with a passphrase, timestamps it, and stores it in a self-contained JSON file, a 'chrono-communique capsule'.

## Features

*   **Secure Encryption:** Uses AES-256-CBC encryption with a passphrase-derived key (PBKDF2) to protect your messages.
*   **Timestamping:** Each capsule records its creation time.
*   **Self-Contained:** Capsules are single JSON files, easy to store and share.
*   **CLI Interface:** Simple command-line operations for creating and opening capsules.

## Installation

1.  **Clone the repository (if not already done):**
    ```bash
    git clone https://github.com/polsala/ApocalypsAI.git
    cd ApocalypsAI/node-utils/nightly-chrono-communique-capsule
    ```
2.  **Install dependencies:**
    This utility uses only built-in Node.js modules, so no `npm install` is strictly required for core functionality. However, if you want to run tests, you'll need `mocha` and `chai`.
    ```bash
    # For running tests (optional)
    npm init -y
    npm install --save-dev mocha chai
    ```

## Usage

### Create a new capsule

```bash
node src/index.js create <message> <passphrase> [output_directory]
```

*   `<message>`: The text message you want to encapsulate. Enclose in quotes if it contains spaces.
*   `<passphrase>`: A secret passphrase used to encrypt and decrypt the message. **Remember this!**
*   `[output_directory]` (optional): The directory where the capsule file will be saved. Defaults to the current directory.

**Example:**

```bash
node src/index.js create "Remember to feed the temporal anomaly detector by Tuesday!" "mySecretPassphrase123" ./capsules
```

This will output the path to the created capsule file.

### Open an existing capsule

```bash
node src/index.js open <capsule_file_path> <passphrase>
```

*   `<capsule_file_path>`: The full path to the `.json` capsule file.
*   `<passphrase>`: The secret passphrase used when the capsule was created.

**Example:**

```bash
node src/index.js open ./capsules/chrono-capsule-1a2b3c4d.json "mySecretPassphrase123"
```

This will output the original message and its creation timestamp.

## Development

### Running Tests

To run the automated tests, navigate to the utility's directory and execute:

```bash
npm test
```

Or directly with `mocha` if installed globally or via `npx`:

```bash
npx mocha tests/index.test.js
```

## License

This project is licensed under the MIT License - see the `LICENSE` file for details.
