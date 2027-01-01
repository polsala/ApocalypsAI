#!/usr/bin/env bash
set -euo pipefail

# Load functions from the main script
source "$(dirname "$0")/../src/main.sh"

# Mock df output: two filesystems, one over the threshold, one under
export DF_OUTPUT=$'Filesystem Size Used Avail Use% Mounted on\n/dev/sda1 100G 85G 15G 85% /\n/dev/sda2 200G 50G 150G 25% /home'

# Test 1: default threshold (80%) – should warn for '/'
export THRESHOLD=80
output=$(check_usage)
expected=$'⚠️  / is 85% full (threshold 80%)'
if [[ "$output" != "$expected" ]]; then
  echo "Test 1 failed: expected '$expected' but got '$output'"
  exit 1
fi

# Test 2: with EMAIL set – should include mock email line
export EMAIL="admin@example.com"
output_email=$(check_usage)
expected_email=$'⚠️  / is 85% full (threshold 80%)\nWould send email to admin@example.com about / usage.'
if [[ "$output_email" != "$expected_email" ]]; then
  echo "Test 2 failed: expected '$expected_email' but got '$output_email'"
  exit 1
fi

echo "All tests passed."
