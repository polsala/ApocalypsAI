#!/usr/bin/env bash

# uptime_report.sh - display uptime with emoji mood
# If an argument is provided, it is interpreted as uptime in seconds (for testing).

set -euo pipefail

# Function to convert seconds to days, hours, minutes
seconds_to_dhms() {
  local total=$1
  local days=$(( total / 86400 ))
  local hours=$(( (total % 86400) / 3600 ))
  local minutes=$(( (total % 3600) / 60 ))
  echo "$days" "$hours" "$minutes"
}

# Get uptime seconds
if [[ $# -ge 1 ]]; then
  uptime_seconds=$1
else
  # Read from /proc/uptime; first field is seconds
  if [[ -r /proc/uptime ]]; then
    uptime_seconds=$(awk '{print int($1)}' /proc/uptime)
  else
    # Fallback to uptime command
    uptime_seconds=$(uptime -s 2>/dev/null || true)
    if [[ -n "$uptime_seconds" ]]; then
      # Convert start time to seconds since epoch
      start_epoch=$(date -d "$uptime_seconds" +%s)
      now_epoch=$(date +%s)
      uptime_seconds=$(( now_epoch - start_epoch ))
    else
      echo "Unable to determine uptime" >&2
      exit 1
    fi
  fi
fi

read -r days hours minutes <<< "$(seconds_to_dhms "$uptime_seconds")"

# Determine emoji
if (( days < 1 )); then
  emoji="🌞"
elif (( days < 3 )); then
  emoji="🌤️"
elif (( days < 7 )); then
  emoji="🌥️"
elif (( days < 30 )); then
  emoji="🌧️"
else
  emoji="🌪️"
fi

printf "System uptime: %d days, %d hours, %d minutes - Mood: %s\n" "$days" "$hours" "$minutes" "$emoji"
