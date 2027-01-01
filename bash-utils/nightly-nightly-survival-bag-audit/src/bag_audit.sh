#!/usr/bin/env bash
# ApocalypsAI Survival Bag Audit Utility

set -euo pipefail

PACK_FILE="${1:-}"

# Default mock pack if none specified or if running stand-alone without args
DEFAULT_PACK="$(mktemp)"
cleanup() {
    rm -f "$DEFAULT_PACK"
}
trap cleanup EXIT

if [ -z "$PACK_FILE" ]; then
    cat << 'EOF' > "$DEFAULT_PACK"
Water Purification Tablets
Duct Tape
Multi-tool
Can Opener
Flashlight
EOF
    PACK_FILE="$DEFAULT_PACK"
fi

echo "=== APOCALYPSAI SURVIVAL BAG AUDIT ==="
echo "Inspecting pack file: $PACK_FILE"
echo "--------------------------------------"

ESSENTIALS=("Water" "Duct Tape" "Multi-tool" "Flashlight")
MISSING=0
FOUND=0

for item in "${ESSENTIALS[@]}"; do
    if grep -qi "$item" "$PACK_FILE"; then
        echo "[✓] Found essential: $item"
        FOUND=$((FOUND + 1))
    else
        echo "[✗] Missing essential: $item"
        MISSING=$((MISSING + 1))
    fi
done

echo "--------------------------------------"
echo "Summary: $FOUND / $((FOUND + MISSING)) essentials secured."

if [ $MISSING -eq 0 ]; then
    echo "Status: READY FOR THE WASTELAND! 🚀"
    exit 0
else
    echo "Status: VULNERABLE! Gather more supplies immediately! ⚠️"
    exit 1
fi
