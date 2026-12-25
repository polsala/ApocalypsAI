#!/usr/bin/env bash
# nightly-uptime-epic-poem: prints a whimsical poem based on system uptime.

# Determine the source of uptime data.
# If the environment variable UPTIME_MOCK is set, use its value (seconds fraction).
# Otherwise read the real uptime from /proc/uptime.
if [[ -n "$UPTIME_MOCK" ]]; then
  uptime_seconds=$(echo "$UPTIME_MOCK" | awk '{print $1}')
else
  if [[ -r /proc/uptime ]]; then
    uptime_seconds=$(awk '{print $1}' /proc/uptime)
  else
    echo "Cannot read /proc/uptime" >&2
    exit 1
  fi
fi

# Strip the fractional part to get an integer number of seconds.
uptime_seconds=${uptime_seconds%.*}

# Convert seconds into days, hours, and minutes.
days=$(( uptime_seconds / 86400 ))
hours=$(( (uptime_seconds % 86400) / 3600 ))
minutes=$(( (uptime_seconds % 3600) / 60 ))

# Choose a poetic line based on the age of the system.
if (( days < 1 )); then
  line="A newborn spark twinkles."
elif (( days < 7 )); then
  line="A week of whispers."
elif (( days < 30 )); then
  line="A month of murmurs."
else
  line="A saga of centuries."
fi

# Output the result.
echo "System uptime: ${days}d ${hours}h ${minutes}m"
echo "The server sings: ${line}"
