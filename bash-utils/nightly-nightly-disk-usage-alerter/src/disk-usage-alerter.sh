#!/usr/bin/env bash

# nightly-disk-usage-alerter
# Checks disk usage for given paths and prints a whimsical warning if usage exceeds a threshold.

set -euo pipefail

# Default values
THRESHOLD=80
PATHS=()

print_help() {
  cat <<'EOF'
Usage: disk-usage-alerter.sh [-p <path>]... [-t <percent>] [-h]

Options:
  -p <path>   Path to check (can be given multiple times). Default: current directory.
  -t <percent>   Usage threshold in percent. Default: 80.
  -h          Show this help message.
EOF
}

# Parse arguments
while getopts ":p:t:h" opt; do
  case $opt in
    p) PATHS+=("$OPTARG") ;;
    t) THRESHOLD="$OPTARG" ;;
    h) print_help; exit 0 ;;
    \?) echo "Invalid option: -$OPTARG" >&2; print_help; exit 1 ;;
    :) echo "Option -$OPTARG requires an argument." >&2; print_help; exit 1 ;;
  esac
done
shift $((OPTIND -1))

# If no paths supplied, use current directory
if [ ${#PATHS[@]} -eq 0 ]; then
  PATHS=(".")
fi

# Function to fetch df output (real or mocked)
get_df_output() {
  local path="$1"
  if [ -n "${DF_MOCK_FILE:-}" ] && [ -f "$DF_MOCK_FILE" ]; then
    # Return only the line that matches the requested path
    grep -E "[[:space:]]+$path$" "$DF_MOCK_FILE" || true
  else
    df -P "$path"
  fi
}

# Function to print a whimsical warning
print_warning() {
  local path="$1"
  local usage="$2"
  cat <<EOF
⚠️  $path is at $usage% capacity!
   _____
  /     \\
 |  X X  |
 |   ^   |
 |  '-'  |
  \\_____/
EOF
}

# Main loop
for check_path in "${PATHS[@]}"; do
  # Get df line (skip header)
  df_line=$(get_df_output "$check_path" | tail -n +2)
  if [ -z "$df_line" ]; then
    echo "Unable to retrieve disk usage for $check_path" >&2
    continue
  fi
  # Extract the Use% column (5th field) and strip the % sign
  usage_percent=$(echo "$df_line" | awk '{print $5}' | tr -d '%')
  # Compare with threshold
  if (( usage_percent > THRESHOLD )); then
    print_warning "$check_path" "$usage_percent"
  else
    echo "$check_path is at $usage_percent% (within threshold)"
  fi
done
