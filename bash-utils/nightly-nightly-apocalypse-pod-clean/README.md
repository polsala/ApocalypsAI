# Apocalypse Pod Cleaner

A whimsical yet useful Bash script designed for system administrators and DevOps wanderers in the wasteland to sweep away zombie containers, dangling images, and orphaned Kubernetes pods before the next cosmic radiation storm hits.

## Usage

```bash
# Run in dry-run mode to see what would be purged
./src/pod_cleaner.sh --dry-run

# Execute actual cleanup
./src/pod_cleaner.sh --force
```

## Features

- Scans for rogue container ghosts
- Purges dangling wasteland images
- Generates a witty survival report
- Fully testable with mock environments
