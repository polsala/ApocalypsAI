# nightly-uptime-epic-poem

**What it does**

A tiny Bash utility that reads the system uptime and prints a short, whimsical poem describing how long the machine has been alive.  It’s perfect for adding a splash of personality to your daily login scripts or cron jobs.

**Features**

- Works on any Linux system with `/proc/uptime`.
- Can be forced to use a mock uptime via the `UPTIME_MOCK` environment variable – handy for testing.
- Outputs both a numeric uptime (`Xd Yh Zm`) and a poetic line that changes with the age of the system.

**Installation**

```bash
# Clone the repository (or copy the files into your project)
git clone https://github.com/polsala/ApocalypsAI.git
cd ApocalypsAI/bash-utils/nightly-uptime-epic-poem

# Make the script executable
chmod +x src/main.sh
```

**Usage**

```bash
# Normal run – reads the real system uptime
./src/main.sh

# Test or demo – supply a fake uptime (seconds.fraction)
UPTIME_MOCK="259200.00 0.00" ./src/main.sh   # pretends the system is 3 days old
```

**Example output**

```
System uptime: 3d 0h 0m
The server sings: A week of whispers.
```

**Testing**

A deterministic test suite lives in `tests/test_main.sh`.  Run it with:

```bash
chmod +x tests/test_main.sh
./tests/test_main.sh
```

All tests should pass, confirming the correct poetic line is chosen for various mocked uptimes.
