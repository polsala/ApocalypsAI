#!/usr/bin/env bash
# Wasteland Survival Beacon Check

CONFIG_FILE="${1:-beacons.conf}"
MODE="${BEACON_MODE:-live}"

log_msg() {
    echo "[$(date +'%Y-%m-%d %H:%M:%S')] $1"
}

check_beacon() {
    local name="$1"
    local host="$2"
    local port="$3"

    if [ "$MODE" = "mock" ]; then
        # Mock rationale: Simulates unpredictable post-apocalyptic network behavior
        if [[ "$host" == "127.0.0.1" ]] || [[ "$host" == "localhost" ]]; then
            echo "BEACON:$name:$host:$port:ONLINE"
            return 0
        else
            echo "BEACON:$name:$host:$port:OFFLINE"
            return 1
        fi
    fi

    if nc -z -w2 "$host" "$port" 2>/dev/null; then
        echo "BEACON:$name:$host:$port:ONLINE"
        return 0
    else
        echo "BEACON:$name:$host:$port:OFFLINE"
        return 1
    fi
}

run_audit() {
    log_msg "Starting Wasteland Beacon Scan..."
    if [ ! -f "$CONFIG_FILE" ]; then
        log_msg "Error: Configuration file $CONFIG_FILE not found!"
        exit 1
    fi

    while IFS=',' read -r name host port || [ -n "$name" ]; do
        [[ "$name" =~ ^#.*$ ]] && continue
        [[ -z "$name" ]] && continue
        check_beacon "$name" "$host" "$port"
    done < "$CONFIG_FILE"
    log_msg "Scan complete."
}

if [[ "${BASH_SOURCE[0]}" == "${0}" ]]; then
    run_audit
fi
