#!/usr/bin/env bash

# Test suite for nightly-disk-usage-alerter.sh

set -euo pipefail

SCRIPT_DIR=$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)
UTIL_PATH="$SCRIPT_DIR/../src/disk-usage-alerter.sh"

# Mock df output file
MOCK_DF=$(mktemp)
cat > "$MOCK_DF" <<'EOF'
Filesystem     1024-blocks    Used Available Capacity Mounted on
/dev/sda1        20971520 18000000   2971520      86% /
/dev/sdb1        10485760  4000000   6485760      38% /data
EOF

# Helper to run the script with mock and capture output
run_alerter() {
  DF_MOCK_FILE="$MOCK_DF" bash "$UTIL_PATH" -p / -p /data -t 80 "$@"
}

# Test 1: Expect warning for '/' (86% > 80%) and normal message for /data
output=$(run_alerter)

# Check that warning appears
if ! echo "$output" | grep -q "⚠️  / is at 86% capacity!"; then
  echo "Test 1 FAILED: Warning for '/' not found"
  exit 1
fi

# Check that normal message appears for /data
if ! echo "$output" | grep -q "/data is at 38% (within threshold)"; then
  echo "Test 1 FAILED: Normal message for '/data' not found"
  exit 1
fi

# Test 2: Lower threshold to 90, no warnings expected
output=$(run_alerter -t 90)
if echo "$output" | grep -q "⚠️"; then
  echo "Test 2 FAILED: Unexpected warning when threshold is 90"
  exit 1
fi

# Clean up
rm -f "$MOCK_DF"

echo "All tests passed."
