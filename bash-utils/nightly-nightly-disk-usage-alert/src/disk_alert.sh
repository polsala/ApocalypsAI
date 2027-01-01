#!/usr/bin/env bash
set -euo pipefail

# Default threshold is 80% if not provided
THRESHOLD=${1:-80}

# Function to obtain df output; can be overridden in tests
get_df_output() {
  df -P -h --output=source,size,used,avail,pcent,target | tail -n +2
}

WARNINGS=0
while IFS= read -r line; do
  # Extract the usage percent and mount point
  pcent=$(echo "$line" | awk '{print $5}' | tr -d '%')
  mount=$(echo "$line" | awk '{print $6}')
  if [[ "$pcent" -gt "$THRESHOLD" ]]; then
    echo "⚠️  $mount is at ${pcent}% usage"
    WARNINGS=1
  fi
done < <(get_df_output)

if [[ "$WARNINGS" -eq 0 ]]; then
  echo "✅ All mounts are below ${THRESHOLD}% usage."
fi
