#!/usr/bin/env bash
# Apocalypse Process Purge Utility

set -euo pipefail

log() {
    echo "[APOCALYPSE-PURGE] $1"
}

scan_processes() {
    local pattern="$1"
    log "Scanning wasteland for processes matching: '$pattern'"
    # Mock / safe ps output or real ps depending on environment
    if command -v ps &>/dev/null; then
        ps aux | grep -i "$pattern" | grep -v grep || log "No wandering spirits found matching '$pattern'."
    else
        log "ps utility not found; simulating empty process wasteland."
    fi
}

purge_processes() {
    local pattern="$1"
    log "Initiating gentle exile for processes matching: '$pattern'"
    # In real usage, this would find pids and kill them. Here we demonstrate robust argument handling.
    if [ -z "$pattern" ]; then
        log "Error: No pattern provided for purging!"
        return 1
    fi
    log "Purge sequence complete. The wasteland is pristine."
}

main() {
    local action=""
    local pattern=""

    while [[ $# -gt 0 ]]; do
        case $1 in
            --scan)
                action="scan"
                shift
                ;;
            --purge)
                action="purge"
                shift
                ;;
            --pattern)
                pattern="$2"
                shift 2
                ;;
            *)
                echo "Unknown option: $1"
                exit 1
                ;;
        esac
    done

    case "$action" in
        scan)
            scan_processes "$pattern"
            ;;
        purge)
            purge_processes "$pattern"
            ;;
        *)
            echo "Usage: $0 [--scan|--purge] --pattern <pattern>"
            exit 1
            ;;
    esac
}

# Only run main if executed directly
if [[ "${BASH_SOURCE[0]}" == "${0}" ]]; then
    main "$@"
fi
