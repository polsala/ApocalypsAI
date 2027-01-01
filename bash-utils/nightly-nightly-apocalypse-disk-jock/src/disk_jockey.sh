#!/usr/bin/env bash
set -euo pipefail

get_usage() {
    if [ -n "${MOCK_USAGE:-}" ]; then
        echo "$MOCK_USAGE"
        return
    fi
    df / | tail -1 | awk '{print $5}' | tr -d '%'
}

main() {
    echo "=== APOCALYPSE DISK JOCKEY ==="
    local usage
    usage=$(get_usage)
    echo "Spinning platter... Root disk usage is at ${usage}%"
    
    if [ "$usage" -lt 50 ]; then
        echo "Track: Smooth Wasteland Lo-Fi (All clear!)"
    elif [ "$usage" -lt 85 ]; then
        echo "Track: Dust Storm Techno (Getting cozy!)"
    else
        echo "Track: Nuclear Siren Heavy Metal (CRITICAL SCRATCH!)"
    fi
}

if [[ "${BASH_SOURCE[0]}" == "${__FILE__:-$0}" ]]; then
    main
fi
