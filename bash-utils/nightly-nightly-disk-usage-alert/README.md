# nightly-disk-usage-alert

Utility that scans the system's disk usage and prints a warning for any mount point whose usage exceeds a configurable threshold.

## Features
- Works with any Unix-like system that provides the `df` command.
- Threshold is configurable via the `THRESHOLD` environment variable (default: **80** percent).
- Optional email notification (mocked) via the `EMAIL` environment variable.
- Test‑friendly: the script can be fed a mock `df` output using the `DF_OUTPUT` environment variable.

## Installation
```bash
# Clone the repository (or copy the utility folder) and make the script executable
chmod +x src/main.sh
```

## Usage
```bash
# Run with default threshold (80%)
./src/main.sh

# Custom threshold of 90%
THRESHOLD=90 ./src/main.sh

# Mock email notification (the script will only echo the intent to send an email)
EMAIL=admin@example.com THRESHOLD=75 ./src/main.sh
```

## Testing
The utility includes a deterministic test suite that runs offline.
```bash
cd tests
./test_main.sh
```
All tests should pass.
