#!/usr/bin/env bash
# Automated tests for beacon_check.sh

set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ROOT_DIR="$(dirname "$SCRIPT_DIR")"
BEACON_SCRIPT="$ROOT_DIR/src/beacon_check.sh"

# Create temporary config file
TEST_CONFIG=$(mktemp)
echo "AlphaOutpost,127.0.0.1,80" > "$TEST_CONFIG"
echo "BetaBunker,192.168.1.99,443" >> "$TEST_CONFIG"

echo "Running test: Mock mode audit..."
export BEACON_MODE="mock"

OUTPUT=$(bash "$BEACON_SCRIPT" "$TEST_CONFIG")

if echo "$OUTPUT" | grep -q "AlphaOutpost:127.0.0.1:80:ONLINE"; then
    echo "[PASS] AlphaOutpost detected as ONLINE"
else
    echo "[FAIL] AlphaOutpost status incorrect"
    exit 1
fi

if echo "$OUTPUT" | grep -q "BetaBunker:192.168.1.99:443:OFFLINE"; then
    echo "[PASS] BetaBunker detected as OFFLINE"
else
    echo "[FAIL] BetaBunker status incorrect"
    exit 1
fi

rm -f "$TEST_CONFIG"
echo "All tests passed successfully!"
