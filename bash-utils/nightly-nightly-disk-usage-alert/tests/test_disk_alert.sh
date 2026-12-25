#!/usr/bin/env bash
set -euo pipefail

# Mock df output for testing purposes
mock_df() {
  cat <<'EOF'
Filesystem Size Used Avail Use% Mounted on
/dev/sda1 100G 85G 15G 85% /
/dev/sda2 200G 50G 150G 25% /home
tmpfs 16G 0 16G 0% /run
EOF
}

# Create a temporary directory for the mock df binary
TMPDIR=$(mktemp -d)
chmod +x "$TMPDIR"
export PATH="$TMPDIR:$PATH"

# Install the mock df that delegates to mock_df function
cat > "$TMPDIR/df" <<'EOF'
#!/usr/bin/env bash
mock_df "$@"
EOF
chmod +x "$TMPDIR/df"

# Test case 1: default threshold (80%) should produce a warning for / at 85%
output=$(bash ../src/disk_alert.sh 80)
expected="⚠️  / is at 85% usage"
if [[ "$output" == *"$expected"* ]]; then
  echo "PASS: warning detected as expected"
else
  echo "FAIL: expected warning not found"
  echo "Output was:"
  echo "$output"
  exit 1
fi

# Test case 2: high threshold (90%) should report no warnings
output2=$(bash ../src/disk_alert.sh 90)
if [[ "$output2" == "✅ All mounts are below 90% usage." ]]; then
  echo "PASS: no warnings as expected"
else
  echo "FAIL: unexpected warning output"
  echo "Output was:"
  echo "$output2"
  exit 1
fi
