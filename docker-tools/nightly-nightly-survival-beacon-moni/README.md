# Survival Beacon Monitor

A containerized utility designed for the wasteland to monitor remote survival beacons, verify encrypted heartbeats, and report telemetry status.

## Quick Start

```bash
docker build -t survival-beacon-monitor .
docker run -p 8080:8080 survival-beacon-monitor
```

## Testing

Run the test suite using pytest inside a Python environment:

```bash
pytest tests/
```
