#!/usr/bin/env bash
set -euo pipefail

SCRIPT="./src/disk_jockey.sh"

# Mock rationale: We override MOCK_USAGE to test different threshold branches deterministically without hitting the real filesystem.

echo "Running test: low usage"
export MOCK_USAGE="30"
output=$(bash "$SCRIPT")
echo "$output" | grep -q "Smooth Wasteland Lo-Fi"

echo "Running test: critical usage"
export MOCK_USAGE="90"
output=$(bash "$SCRIPT")
echo "$output" | grep -q "Nuclear Siren Heavy Metal"

echo "ALL TESTS PASSED SUCCESSFULLY!"
