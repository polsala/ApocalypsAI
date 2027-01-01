#!/usr/bin/env bash
# nightly-wasteland-disk-guardian
# Checks disk usage for a given path (default /) and prints a themed warning if usage exceeds THRESHOLD.

THRESHOLD=80
TARGET="${1:-/}"

# Get usage percent using df -P -k
USAGE=$(df -P "$TARGET" | awk 'NR==2 {print $5}' | tr -d '%')

if [[ -z "$USAGE" ]]; then
  echo "Error: Unable to determine disk usage for $TARGET" >&2
  exit 2
fi

if (( USAGE > THRESHOLD )); then
  cat <<'EOF'
   _____                     _   _                 
  / ____|                   | | (_)                
 | (___   ___  __ _ _ __ ___| |_ _  ___  _ __  ___ 
  \___ \ / _ \/ _` | '__/ __| __| |/ _ \| '_ \/ __|
  ____) |  __/ (_| | | | (__| |_| | (_) | | | \__ \
 |_____/ \___|\__, |_|  \___|\__|_|\___/|_| |_|___/
               __/ |                           
              |___/                            
EOF
  echo "⚠️  Disk usage at ${USAGE}% on $TARGET – the wasteland is expanding!"
  exit 1
else
  echo "✅  Disk usage at ${USAGE}% on $TARGET – all is calm."
  exit 0
fi
