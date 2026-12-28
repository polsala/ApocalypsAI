#!/usr/bin/env bash
# Mock rationale: Testing bash automation script logic and flag handling without requiring a real Docker/K8s daemon.

set -euo pipefail

SCRIPT="./src/pod_cleaner.sh"

if [ ! -x "$SCRIPT" ]; then
  chmod +x "$SCRIPT"
fi

echo "Running test: Dry run mode..."
OUTPUT=$($SCRIPT --dry-run)
echo "$OUTPUT" | grep -q "Dry Run"

echo "Running test: Force execution mode..."
OUTPUT=$($SCRIPT --force)
echo "$OUTPUT" | grep -q "Success"

echo "Running test: Missing flags error handling..."
if $SCRIPT 2>/dev/null; then
  echo "Test failed: Expected exit non-zero when no flags provided"
  exit 1
else
  echo "Test passed: Correctly caught missing flags"
fi

echo "All tests passed successfully!"
