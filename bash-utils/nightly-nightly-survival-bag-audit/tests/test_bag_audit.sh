#!/usr/bin/env bash
# Mock rationale: Tests the audit script behavior against valid and incomplete gear lists offline.

set -euo pipefail

SCRIPT="./src/bag_audit.sh"
TEST_DIR="$(mktemp -d)"
cleanup_tests() {
    rm -rf "$TEST_DIR"
}
trap cleanup_tests EXIT

echo "Running test: Default pack (should pass or fail depending on default contents)..."
# Make executable
chmod +x "$SCRIPT"

# Test 1: Complete pack
COMPLETE_PACK="$TEST_DIR/complete.txt"
cat << 'EOF' > "$COMPLETE_PACK"
Water bottle
Duct tape roll
Multi-tool deluxe
Flashlight with spare batteries
EOF

if bash "$SCRIPT" "$COMPLETE_PACK"; then
    echo "[PASS] Complete pack audit succeeded as expected."
else
    echo "[FAIL] Complete pack audit failed unexpectedly."
    exit 1
fi

# Test 2: Incomplete pack
INCOMPLETE_PACK="$TEST_DIR/incomplete.txt"
cat << 'EOF' > "$INCOMPLETE_PACK"
Stuffed animal
Empty tin can
EOF

if bash "$SCRIPT" "$INCOMPLETE_PACK"; then
    echo "[FAIL] Incomplete pack audit should have failed but succeeded."
    exit 1
else
    echo "[PASS] Incomplete pack audit correctly flagged missing items."
fi

echo "All shell tests passed successfully!"
