#!/usr/bin/env bash

# test_uptime_report.sh - unit tests for uptime_report.sh

set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/../src" && pwd)"
SCRIPT="$SCRIPT_DIR/uptime_report.sh"

# Helper to run script and capture output
run() {
  "$SCRIPT" "$@"
}

# Test cases: seconds -> expected emoji
# Mapping based on the utility's logic:
# <1 day -> 🌞, 1-3 days -> 🌤️, 3-7 days -> 🌥️, 7-30 days -> 🌧️, >30 days -> 🌪️

declare -A test_cases=(
  ["43200"]="🌞"      # 0.5 day
  ["172800"]="🌤️"    # 2 days
  ["432000"]="🌥️"    # 5 days
  ["864000"]="🌧️"    # 10 days
  ["3456000"]="🌪️"   # 40 days
)

for secs in "${!test_cases[@]}"; do
  expected="${test_cases[$secs]}"
  output=$(run "$secs")
  if [[ "$output" != *"$expected"* ]]; then
    echo "FAIL: for $secs seconds expected $expected but got: $output"
    exit 1
  fi
done

echo "All tests passed."
