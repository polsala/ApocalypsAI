const { expect } = require('chai');
const sinon = require('sinon');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { createCapsule, openCapsule, _encrypt, _decrypt } = require('../src/index');

describe('Chrono-Communique Capsule', () => {
  let sandbox;
  let consoleStub;
  let exitStub;

  beforeEach(() => {
    sandbox = sinon.createSandbox();
    consoleStub = sandbox.stub(console, 'log');
    sandbox.stub(console, 'error');
    exitStub = sandbox.stub(process, 'exit');

    // Mock rationale: Ensure deterministic output for crypto operations
    sandbox.stub(crypto, 'randomBytes').returns(Buffer.from('a'.repeat(64), 'hex')); // Fixed salt/IV
    sandbox.stub(crypto, 'randomUUID').returns('fixed-uuid-1234'); // Fixed capsule ID
  });

  afterEach(() => {
    sandbox.restore();
  });

  describe('Encryption and Decryption', () => {
    it('should encrypt and decrypt a message successfully', async () => {
      const message = 'Test message for encryption.';
      const passphrase = 'securePassword';

      const { encryptedData, iv, salt } = await _encrypt(message, passphrase);
      expect(encryptedData).to.be.a('string').and.not.equal(message);
      expect(iv).to.be.a('string');
      expect(salt).to.be.a('string');

      const decryptedMessage = await _decrypt(encryptedData, iv, salt, passphrase);
      expect(decryptedMessage).to.equal(message);
    });

    it('should fail to decrypt with an incorrect passphrase', async () => {
      const message = 'Another test message.';
      const passphrase = 'correctPassword';
      const incorrectPassphrase = 'wrongPassword';

      const { encryptedData, iv, salt } = await _encrypt(message, passphrase);

      let error;
      try {
        await _decrypt(encryptedData, iv, salt, incorrectPassphrase);
      } catch (e) {
        error = e;
      }
      expect(error).to.be.an('error');
      expect(error.message).to.include('bad decrypt');
    });
  });

  describe('createCapsule', () => {
    const testMessage = 'Hello, future!';
    const testPassphrase = 'futureProof';
    const testOutputDir = './temp_capsules';
    const expectedCapsuleId = 'fixed'; // From mocked crypto.randomUUID().split('-')[0]
    const expectedFilename = `chrono-capsule-${expectedCapsuleId}.json`;
    const expectedOutputPath = path.join(testOutputDir, expectedFilename);

    let writeFileSyncStub;
    let existsSyncStub;
    let mkdirSyncStub;

    beforeEach(() => {
      // Mock rationale: Prevent actual file system operations during tests
      writeFileSyncStub = sandbox.stub(fs, 'writeFileSync');
      existsSyncStub = sandbox.stub(fs, 'existsSync').returns(false); // Assume dir doesn't exist initially
      mkdirSyncStub = sandbox.stub(fs, 'mkdirSync');
    });

    it('should create a capsule file with correct content', async () => {
      await createCapsule(testMessage, testPassphrase, testOutputDir);

      expect(mkdirSyncStub.calledWith(testOutputDir, { recursive: true })).to.be.true;
      expect(writeFileSyncStub.calledOnce).to.be.true;
      expect(writeFileSyncStub.args[0][0]).to.equal(expectedOutputPath);

      const writtenContent = JSON.parse(writeFileSyncStub.args[0][1]);
      expect(writtenContent).to.have.all.keys(
        'id', 'timestamp', 'encryptedData', 'iv', 'salt', 'algorithm', 'keyDerivation'
      );
      expect(writtenContent.id).to.equal(expectedCapsuleId);
      expect(writtenContent.encryptedData).to.not.equal(testMessage);
      expect(consoleStub.calledWith(`Capsule created successfully: ${expectedOutputPath}`)).to.be.true;
    });

    it('should not create directory if it already exists', async () => {
      existsSyncStub.returns(true); // Mock rationale: Simulate directory already existing
      await createCapsule(testMessage, testPassphrase, testOutputDir);
      expect(mkdirSyncStub.called).to.be.false;
    });

    it('should exit with error if message is missing', async () => {
      await createCapsule(null, testPassphrase, testOutputDir);
      expect(console.error.calledWith('Error: Message and passphrase are required.')).to.be.true;
      expect(exitStub.calledWith(1)).to.be.true;
    });

    it('should exit with error if passphrase is missing', async () => {
      await createCapsule(testMessage, null, testOutputDir);
      expect(console.error.calledWith('Error: Message and passphrase are required.')).to.be.true;
      expect(exitStub.calledWith(1)).to.be.true;
    });

    it('should handle file write errors gracefully', async () => {
      writeFileSyncStub.throws(new Error('Disk full!')); // Mock rationale: Simulate a file system error
      await createCapsule(testMessage, testPassphrase, testOutputDir);
      expect(console.error.calledWith('Failed to create capsule:', 'Disk full!')).to.be.true;
      expect(exitStub.calledWith(1)).to.be.true;
    });
  });

  describe('openCapsule', () => {
    const capsulePath = './test_capsule.json';
    const correctPassphrase = 'correctHorseBatteryStaple';
    const originalMessage = 'This is a secret message from the past.';
    const capsuleId = 'test-id';
    let readFileSyncStub;

    const mockCapsuleContent = async (message, passphrase) => {
      const { encryptedData, iv, salt } = await _encrypt(message, passphrase);
      return JSON.stringify({
        id: capsuleId,
        timestamp: new Date().toISOString(),
        encryptedData: encryptedData,
        iv: iv,
        salt: salt,
        algorithm: 'aes-256-cbc',
        keyDerivation: { method: 'PBKDF2', iterations: 100000, digest: 'sha512' }
      }, null, 2);
    };

    beforeEach(async () => {
      // Mock rationale: Provide a controlled capsule file content for reading
      readFileSyncStub = sandbox.stub(fs, 'readFileSync');
      readFileSyncStub.withArgs(capsulePath, 'utf8').returns(await mockCapsuleContent(originalMessage, correctPassphrase));
    });

    it('should open and decrypt a capsule successfully', async () => {
      await openCapsule(capsulePath, correctPassphrase);

      expect(consoleStub.calledWithMatch(/--- Chrono-Communique Capsule ---/)).to.be.true;
      expect(consoleStub.calledWithMatch(`Capsule ID: ${capsuleId}`)).to.be.true;
      expect(consoleStub.calledWithMatch(`Message:\n${originalMessage}`)).to.be.true;
    });

    it('should exit with error if capsule path is missing', async () => {
      await openCapsule(null, correctPassphrase);
      expect(console.error.calledWith('Error: Capsule path and passphrase are required.')).to.be.true;
      expect(exitStub.calledWith(1)).to.be.true;
    });

    it('should exit with error if passphrase is missing', async () => {
      await openCapsule(capsulePath, null);
      expect(console.error.calledWith('Error: Capsule path and passphrase are required.')).to.be.true;
      expect(exitStub.calledWith(1)).to.be.true;
    });

    it('should exit with error if capsule file not found', async () => {
      readFileSyncStub.throws(Object.assign(new Error('File not found'), { code: 'ENOENT' })); // Mock rationale: Simulate file not found
      await openCapsule(capsulePath, correctPassphrase);
      expect(console.error.calledWith(`Error: Capsule file not found at ${capsulePath}`)).to.be.true;
      expect(exitStub.calledWith(1)).to.be.true;
    });

    it('should exit with error if incorrect passphrase is provided', async () => {
      const incorrectPassphrase = 'wrongPassword';
      await openCapsule(capsulePath, incorrectPassphrase);
      expect(console.error.calledWith('Error: Incorrect passphrase or corrupted capsule.')).to.be.true;
      expect(exitStub.calledWith(1)).to.be.true;
    });

    it('should exit with error if capsule file format is invalid', async () => {
      readFileSyncStub.withArgs(capsulePath, 'utf8').returns(JSON.stringify({ id: 'bad', timestamp: 'now' })); // Mock rationale: Simulate malformed JSON
      await openCapsule(capsulePath, correctPassphrase);
      expect(console.error.calledWith('Error: Invalid capsule file format.')).to.be.true;
      expect(exitStub.calledWith(1)).to.be.true;
    });

    it('should handle general parsing errors gracefully', async () => {
      readFileSyncStub.withArgs(capsulePath, 'utf8').returns('not valid json'); // Mock rationale: Simulate non-JSON content
      await openCapsule(capsulePath, correctPassphrase);
      expect(console.error.calledWithMatch('Failed to open capsule:', 'Unexpected token')).to.be.true;
      expect(exitStub.calledWith(1)).to.be.true;
    });
  });
});
