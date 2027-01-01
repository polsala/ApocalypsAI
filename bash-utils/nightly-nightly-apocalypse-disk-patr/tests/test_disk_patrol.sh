#!/usr/bin/env bash
# Mock rationale: Test script validates syntax and execution on root mount without harming real files.

echo "Running tests for disk_patrol.sh..."

# Test syntax validity
if bash -n src/disk_patrol.sh; then
    echo "Syntax test passed."
else
    echo "Syntax test failed!"
    exit 1
fi

# Test execution on standard path
if ./src/disk_patrol.sh / >/dev/null 2>&1; then
    echo "Execution test passed."
else
    echo "Execution test failed!"
    exit 1
fi

echo "All disk patrol tests passed successfully!"
