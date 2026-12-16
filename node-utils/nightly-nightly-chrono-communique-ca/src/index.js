const crypto = require('crypto');
const fs = require('fs');
const path = require('path');

const ALGORITHM = 'aes-256-cbc';
const KEY_LENGTH = 32; // 256 bits
const IV_LENGTH = 16;  // 128 bits
const SALT_LENGTH = 64;
const ITERATIONS = 100000;
const DIGEST = 'sha512';

/**
 * Derives a key from a passphrase using PBKDF2.
 * @param {string} passphrase - The user's secret passphrase.
 * @param {Buffer} salt - A random salt buffer.
 * @returns {Promise<Buffer>} The derived key.
 */
function deriveKey(passphrase, salt) {
  return new Promise((resolve, reject) => {
    crypto.pbkdf2(passphrase, salt, ITERATIONS, KEY_LENGTH, DIGEST, (err, key) => {
      if (err) reject(err);
      else resolve(key);
    });
  });
}

/**
 * Encrypts a message using AES-256-CBC.
 * @param {string} message - The plaintext message.
 * @param {string} passphrase - The secret passphrase.
 * @returns {Promise<{encryptedData: string, iv: string, salt: string}>} Encrypted data, IV, and salt as hex strings.
 */
async function encrypt(message, passphrase) {
  const salt = crypto.randomBytes(SALT_LENGTH);
  const key = await deriveKey(passphrase, salt);
  const iv = crypto.randomBytes(IV_LENGTH);
  const cipher = crypto.createCipheriv(ALGORITHM, key, iv);

  let encrypted = cipher.update(message, 'utf8', 'hex');
  encrypted += cipher.final('hex');

  return {
    encryptedData: encrypted,
    iv: iv.toString('hex'),
    salt: salt.toString('hex'),
  };
}

/**
 * Decrypts an encrypted message using AES-256-CBC.
 * @param {string} encryptedData - The encrypted message as a hex string.
 * @param {string} iv - The IV as a hex string.
 * @param {string} salt - The salt as a hex string.
 * @param {string} passphrase - The secret passphrase.
 * @returns {Promise<string>} The decrypted plaintext message.
 */
async function decrypt(encryptedData, iv, salt, passphrase) {
  const key = await deriveKey(passphrase, Buffer.from(salt, 'hex'));
  const decipher = crypto.createDecipheriv(ALGORITHM, key, Buffer.from(iv, 'hex'));

  let decrypted = decipher.update(encryptedData, 'hex', 'utf8');
  decrypted += decipher.final('utf8');

  return decrypted;
}

/**
 * Creates a new chrono-communique capsule file.
 * @param {string} message - The message to encapsulate.
 * @param {string} passphrase - The passphrase for encryption.
 * @param {string} [outputDir='./'] - The directory to save the capsule.
 */
async function createCapsule(message, passphrase, outputDir = './') {
  if (!message || !passphrase) {
    console.error('Error: Message and passphrase are required.');
    process.exit(1);
  }

  try {
    const { encryptedData, iv, salt } = await encrypt(message, passphrase);
    const timestamp = new Date().toISOString();
    const capsuleId = crypto.randomUUID().split('-')[0]; // Shorten for filename

    const capsule = {
      id: capsuleId,
      timestamp: timestamp,
      encryptedData: encryptedData,
      iv: iv,
      salt: salt,
      algorithm: ALGORITHM,
      keyDerivation: { method: 'PBKDF2', iterations: ITERATIONS, digest: DIGEST }
    };

    const filename = `chrono-capsule-${capsuleId}.json`;
    const outputPath = path.join(outputDir, filename);

    if (!fs.existsSync(outputDir)) {
      fs.mkdirSync(outputDir, { recursive: true });
    }
    fs.writeFileSync(outputPath, JSON.stringify(capsule, null, 2));

    console.log(`Capsule created successfully: ${outputPath}`);
  } catch (error) {
    console.error('Failed to create capsule:', error.message);
    process.exit(1);
  }
}

/**
 * Opens and decrypts a chrono-communique capsule file.
 * @param {string} capsulePath - The path to the capsule file.
 * @param {string} passphrase - The passphrase for decryption.
 */
async function openCapsule(capsulePath, passphrase) {
  if (!capsulePath || !passphrase) {
    console.error('Error: Capsule path and passphrase are required.');
    process.exit(1);
  }

  try {
    const capsuleContent = fs.readFileSync(capsulePath, 'utf8');
    const capsule = JSON.parse(capsuleContent);

    if (!capsule.encryptedData || !capsule.iv || !capsule.salt) {
      console.error('Error: Invalid capsule file format.');
      process.exit(1);
    }

    const decryptedMessage = await decrypt(capsule.encryptedData, capsule.iv, capsule.salt, passphrase);

    console.log(`\n--- Chrono-Communique Capsule ---`);
    console.log(`Capsule ID: ${capsule.id}`);
    console.log(`Created On: ${capsule.timestamp}`);
    console.log(`Message:\n${decryptedMessage}`);
    console.log(`---------------------------------`);

  } catch (error) {
    if (error.code === 'ENOENT') {
      console.error(`Error: Capsule file not found at ${capsulePath}`);
    } else if (error.message.includes('bad decrypt')) {
      console.error('Error: Incorrect passphrase or corrupted capsule.');
    } else {
      console.error('Failed to open capsule:', error.message);
    }
    process.exit(1);
  }
}

// CLI entry point
if (require.main === module) {
  const args = process.argv.slice(2);
  const command = args[0];

  switch (command) {
    case 'create':
      const message = args[1];
      const passphraseCreate = args[2];
      const outputDir = args[3];
      createCapsule(message, passphraseCreate, outputDir);
      break;
    case 'open':
      const capsulePath = args[1];
      const passphraseOpen = args[2];
      openCapsule(capsulePath, passphraseOpen);
      break;
    default:
      console.log('Usage:');
      console.log('  node src/index.js create <message> <passphrase> [output_directory]');
      console.log('  node src/index.js open <capsule_file_path> <passphrase>');
      process.exit(1);
  }
}

// Export for testing
module.exports = {
  createCapsule,
  openCapsule,
  _encrypt: encrypt, // Export internal for detailed testing
  _decrypt: decrypt  // Export internal for detailed testing
};
