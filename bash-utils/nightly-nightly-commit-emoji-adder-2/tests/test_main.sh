#!/usr/bin/env bash
set -euo pipefail

# Resolve script path
SCRIPT_PATH="$(cd "$(dirname "${BASH_SOURCE[0]}")/../src" && pwd)/main.sh"

run_test() {
  local input="$1"
  local expected="$2"
  local result
  result=$(echo "$input" | "$SCRIPT_PATH")
  if [[ "$result" != "$expected" ]]; then
    echo "FAIL: input='$input' expected='$expected' got='$result'" >&2
    exit 1
  fi
}

# Test cases
run_test "feat: add login" "🚀 feat: add login"
run_test "fix: correct typo" "🐛 fix: correct typo"
run_test "docs: update readme" "📚 docs: update readme"
run_test "chore: clean up" "🧹 chore: clean up"
run_test "refactor: improve loop" "♻️ refactor: improve loop"
run_test "unknown: something" "🛠️ unknown: something"

echo "All tests passed."
