# Apocalypse Process Purge

A whimsical yet practical Bash utility designed for the wasteland system administrator. When runaway zombie processes refuse to yield to the void, `process-purge` tracks them down, evaluates their survival threat level, and either offers them a soothing lullaby or safely terminates them.

## Usage

```bash
# Scan for runaway processes matching a pattern
./src/process_purge.sh --scan --pattern "zombie"

# Purge processes with extreme prejudice (and style)
./src/process_purge.sh --purge --pattern "resource-hog"
```

## Tests

Run the test suite to ensure your system purge mechanics are nominal:

```bash
bash ./tests/test_process_purge.sh
```
