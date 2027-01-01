# Nightly Disk Usage Alerter

A whimsical bash utility that scans one or more filesystem paths and alerts you with ASCII art when disk usage exceeds a configurable threshold. Perfect for CI jobs, cron checks, or just to keep your server from silently filling up.

## Installation

```bash
git clone https://github.com/polsala/ApocalypsAI.git
cd utils/bash-utils/nightly-disk-usage-alerter
chmod +x src/disk-usage-alerter.sh
```

## Usage

```bash
./src/disk-usage-alerter.sh -p /var -t 85
```

**Options**

- `-p <path>` : Path to check (can be given multiple times). Default: current directory.
- `-t <percent>` : Usage threshold in percent. Default: 80.
- `-h` : Show help.

If a path exceeds the threshold, the script prints a warning with a little skull ASCII:

```
⚠️  /var is at 92% capacity!
   _____
  /     \\
 |  X X  |
 |   ^   |
 |  '-'  |
  \\_____/
```

## How it works

The script runs `df -P` on each path, parses the `%` column, and compares it to the threshold. For testability, you can set the environment variable `DF_MOCK_FILE` to a file containing `df` output; the script will read from that file instead of invoking `df`.

## Testing

Run the bundled tests with:

```bash
bash tests/test_disk_usage_alerter.sh
```
