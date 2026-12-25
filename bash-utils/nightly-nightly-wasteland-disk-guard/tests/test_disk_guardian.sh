#!/usr/bin/env bash
# Tests for nightly-wasteland-disk-guardian

set -e

# Create a temporary mock df script
MOCK_DF=$(mktemp)
cat > "$MOCK_DF" <<'EOF'
#!/usr/bin/env bash
# Mock df: prints fixed usage based on argument
if [[ "$1" == "/" ]]; then
  echo "Filesystem     1K-blocks    Used Available Use% Mounted on"
  echo "/dev/sda1       1000000  850000   150000  85% /"
else
  echo "Filesystem     1K-blocks    Used Available Use% Mounted on"
  echo "/dev/sdb1       1000000  500000   500000  50% /data"
fi
EOF
chmod +x "$MOCK_DF"

# Prepend mock directory to PATH so that ./src/disk_guardian.sh calls it
export PATH="$(dirname "$MOCK_DF"):$PATH"

# Test high usage (should warn and exit 1)
output=$("./src/disk_guardian.sh" "/" 2>&1) && status=$? || status=$?
if [[ $status -ne 1 ]]; then
  echo "FAIL: Expected exit 1 for high usage, got $status"
  exit 1
fi
if [[ "$output" != *"⚠️"* ]]; then
  echo "FAIL: Expected warning emoji in output"
  exit 1
fi

# Test low usage (should succeed and exit 0)
output=$("./src/disk_guardian.sh" "/data" 2>&1) && status=$? || status=$?
if [[ $status -ne 0 ]]; then
  echo "FAIL: Expected exit 0 for low usage, got $status"
  exit 1
fi
if [[ "$output" != *"✅"* ]]; then
  echo "FAIL: Expected success emoji in output"
  exit 1
fi

echo "All tests passed."
