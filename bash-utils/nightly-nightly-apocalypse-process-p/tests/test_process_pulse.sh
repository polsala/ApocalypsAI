#!/usr/bin/env bash
# Test suite for Apocalypse Process Pulse

set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
SRC_SCRIPT="$SCRIPT_DIR/../src/process_pulse.sh"

echo "Running tests for process_pulse.sh..."

# Test 1: All processes running in mock mode
export MOCK_PROCESS_STATE=1
export MOCK_RUNNING="sshd cron systemd"
export PROCESS_LIST="sshd cron systemd"

output=$(bash "$SRC_SCRIPT")
status=$?

if [ $status -eq 0 ] && echo "$output" | grep -q "OPTIMAL SURVIVAL STATE"; then
    echo "[PASS] Test 1: All processes running successfully handled."
else
    echo "[FAIL] Test 1 failed. Output: $output"
    exit 1
fi

# Test 2: Some processes missing in mock mode
export MOCK_RUNNING="sshd"
export PROCESS_LIST="sshd cron systemd"

set +e
output=$(bash "$SRC_SCRIPT")
status=$?
set -e

if [ $status -ne 0 ] && echo "$output" | grep -q "DEGRADED WASTELAND CONDITIONS"; then
    echo "[PASS] Test 2: Missing processes correctly flagged as degraded."
else
    echo "[FAIL] Test 2 failed. Output: $output"
    exit 1
fi

echo "All tests passed successfully!"
