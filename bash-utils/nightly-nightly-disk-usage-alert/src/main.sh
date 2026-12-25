#!/usr/bin/env bash
set -euo pipefail

# Default threshold (percentage) if not provided
THRESHOLD="${THRESHOLD:-80}"
# Optional email address for mock notification
EMAIL="${EMAIL:-}"

# Retrieve df output; can be overridden for testing via DF_OUTPUT
get_df_output() {
  if [[ -n "${DF_OUTPUT:-}" ]]; then
    printf "%s\n" "$DF_OUTPUT"
  else
    df -P
  fi
}

# Core logic: parse df output and emit warnings
check_usage() {
  local output
  output=$(get_df_output)
  while IFS= read -r line; do
    # Skip header line
    if [[ "$line" == Filesystem* ]]; then
      continue
    fi
    # Extract the Use% column (5th) and mount point (6th)
    usage=$(echo "$line" | awk '{print $5}' | tr -d '%')
    mount=$(echo "$line" | awk '{print $6}')
    if (( usage >= THRESHOLD )); then
      echo "⚠️  $mount is ${usage}% full (threshold ${THRESHOLD}%)"
      if [[ -n "$EMAIL" ]]; then
        echo "Would send email to $EMAIL about $mount usage."
      fi
    fi
  done <<< "$output"
}

# Execute when run directly
if [[ "${BASH_SOURCE[0]}" == "${0}" ]]; then
  check_usage
fi
