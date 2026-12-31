# Apocalypse Process Pulse

A whimsical yet useful Bash utility designed for wasteland system administrators to monitor essential system services (like SSH, cron, and custom anomaly detectors) with dramatic flair.

## Usage

```bash
# Run with default checks
./src/process_pulse.sh

# Run with custom process list
PROCESS_LIST="sshd cron wasteland-sentinel" ./src/process_pulse.sh
```

## Testing

Run the test suite using standard test harness or bash:

```bash
bash tests/test_process_pulse.sh
```
