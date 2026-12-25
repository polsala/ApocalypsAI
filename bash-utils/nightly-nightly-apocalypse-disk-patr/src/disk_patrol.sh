#!/usr/bin/env bash
# Apocalypse Disk Patrol Script

TARGET_PATH="${1:-/}"

if ! df -h "$TARGET_PATH" >/dev/null 2>&1; then
    echo "Error: Invalid mount point '$TARGET_PATH'"
    exit 1
fi

# Mockable df percentage extraction or actual usage
USAGE=$(df -h "$TARGET_PATH" | awk 'NR==2 {print $5}' | tr -d '%')

echo "[PATROL] Inspecting sector: $TARGET_PATH"
echo "[PATROL] Current capacity consumed: ${USAGE}%"

if [ "$USAGE" -gt 90 ]; then
    echo "CRITICAL: Wasteland storage is nearly exhausted! Dump the old radiation logs immediately!"
    exit 2
elif [ "$USAGE" -gt 75 ]; then
    echo "WARNING: Resources are getting tight. Consider scavenging a larger drive."
    exit 1
else
    echo "OPTIMAL: Plenty of room left for new fallout shelters and backups."
    exit 0
fi
