# nightly-disk-usage-alert

Utility that scans disk usage and warns when any mount exceeds a configurable threshold (default 80%). Useful for quick health checks in CI pipelines or on servers.

## Usage

```sh
./src/disk_alert.sh          # uses default 80% threshold
./src/disk_alert.sh 90      # warn if usage > 90%
```

The script prints lines like:

```
⚠️  / is at 85% usage
```

If all mounts are below the threshold, it prints:

```
✅ All mounts are below 80% usage.
```

## Testing

Run the test suite with:

```sh
bash tests/test_disk_alert.sh
```

The tests mock `df` output to verify both warning and non‑warning scenarios.
