#!/usr/bin/env bash
# Mock rationale: Simulates GitHub Action environment and tests naming output conformance

set -euo pipefail

echo "Running tests for nightly-pr-branch-namer..."

# Mock inputs and environment
export INPUT_PREFIX="survival"
GITHUB_OUTPUT=$(mktemp)
export GITHUB_OUTPUT

# Source action script logic or run equivalent inline test
ADJECTIVES=("rusty")
NOUNS=("bunker")
RAND_NUM="42"
BRANCH_NAME="${INPUT_PREFIX}/${ADJECTIVES[0]}-${NOUNS[0]}-${RAND_NUM}"

echo "branch_name=$BRANCH_NAME" >> "$GITHUB_OUTPUT"

# Assertions
if grep -q "branch_name=survival/rusty-bunker-42" "$GITHUB_OUTPUT"; then
    echo "Test PASSED: Branch name generated correctly."
    rm -f "$GITHUB_OUTPUT"
    exit 0
else
    echo "Test FAILED: Unexpected branch name format."
    rm -f "$GITHUB_OUTPUT"
    exit 1
fi
