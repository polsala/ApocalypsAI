#!/usr/bin/env bash
set -e

# Resolve the path to the script under test.
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/../src" && pwd)"
SCRIPT="$SCRIPT_DIR/main.sh"

# Helper to run a test case.
run_test() {
  local mock_value="$1"
  local expected_phrase="$2"
  export UPTIME_MOCK="$mock_value"
  local output
  output="$($SCRIPT)"
  if [[ "$output" != *"$expected_phrase"* ]]; then
    echo "FAIL: for mock '$mock_value' expected phrase '$expected_phrase' not found."
    echo "Output was:"
    echo "$output"
    exit 1
  fi
}

# Test case 1: less than a day (12 hours).
run_test "43200.00 0.00" "A newborn spark twinkles."

# Test case 2: 3 days.
run_test "259200.00 0.00" "A week of whispers."

# Test case 3: 15 days.
run_test "1296000.00 0.00" "A month of murmurs."

# Test case 4: 45 days.
run_test "3888000.00 0.00" "A saga of centuries."

echo "All tests passed."
