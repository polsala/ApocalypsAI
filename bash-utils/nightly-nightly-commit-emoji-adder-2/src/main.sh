#!/usr/bin/env bash
set -euo pipefail

# Determine input source
if [[ $# -gt 0 ]]; then
  input_file="$1"
  if [[ ! -f "$input_file" ]]; then
    echo "File not found: $input_file" >&2
    exit 1
  fi
  mapfile -t lines < "$input_file"
else
  mapfile -t lines
fi

# Process each line (only first non‑empty line)
for line in "${lines[@]}"; do
  [[ -z "$line" ]] && continue
  commit_msg="$line"
  break
done

# Default if empty
if [[ -z "${commit_msg:-}" ]]; then
  echo "No commit message provided" >&2
  exit 1
fi

# Extract type before colon and normalize to lowercase
type="${commit_msg%%:*}"
type="${type,,}"

declare -A emoji_map=(
  ["feat"]="🚀"
  ["fix"]="🐛"
  ["docs"]="📚"
  ["chore"]="🧹"
  ["refactor"]="♻️"
  ["test"]="✅"
  ["style"]="🎨"
  ["perf"]="⚡️"
  ["build"]="🏗️"
  ["ci"]="🤖"
)

emoji="${emoji_map[$type]:-🛠️}"

echo "$emoji $commit_msg"
