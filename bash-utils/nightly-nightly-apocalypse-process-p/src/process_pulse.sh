#!/usr/bin/env bash
# Apocalypse Process Pulse - Wasteland Health Check

set -euo pipefail

DEFAULT_PROCESSES=("sshd" "cron" "systemd")
# Allow override via environment variable
IFS=' ' read -r -a CHECK_PROCESSES <<< "${PROCESS_LIST:-${DEFAULT_PROCESSES[*]}}"

print_banner() {
    echo "========================================"
    echo "  APOCALYPSE PROCESS PULSE v1.0         "
    echo "========================================"
}

check_processes() {
    local active_count=0
    local total_count=${#CHECK_PROCESSES[@]}

    for proc in "${CHECK_PROCESSES[@]}"; do
        # Mock rationale: we check either real pgrep or check a mock environment variable for testing
        if [ -n "${MOCK_PROCESS_STATE:-}" ]; then
            # In mock mode, check if proc is in MOCK_RUNNING list
            if [[ " $MOCK_RUNNING " =~ " $proc " ]]; then
                echo "[PULSE] 🔥 Process '$proc' is ALIVE and thriving in the dust!"
                active_count=$((active_count + 1))
            else
                echo "[PULSE] 💀 Process '$proc' has PERISHED in the wasteland!"
            fi
        else
            if pgrep -x "$proc" > /dev/null 2>&1; then
                echo "[PULSE] 🔥 Process '$proc' (PID: $(pgrep -x "$proc" | head -n1)) is ALIVE!"
                active_count=$((active_count + 1))
            else
                echo "[PULSE] 💀 Process '$proc' is DEAD or missing!"
            fi
        fi
    done

    echo "----------------------------------------"
    echo "Summary: $active_count / $total_count processes operational."
    if [ "$active_count" -eq "$total_count" ]; then
        echo "Status: OPTIMAL SURVIVAL STATE 🚀"
        return 0
    else
        echo "Status: DEGRADED WASTELAND CONDITIONS ⚠️"
        return 1
    fi
}

if [[ "${BASH_SOURCE[0]}" == "${0}" ]]; then
    print_banner
    check_processes
fi
