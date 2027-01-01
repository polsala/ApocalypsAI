# Void Ping

A whimsical yet useful concurrent network utility written in Go. It measures latency and connection stability across multiple endpoints, simulating pings to deep-space relays and wasteland beacons.

## Usage

```bash
go run src/main.go -targets=api.github.com,google.com,example.com -count=3
```

## Features

- Concurrent probing of multiple targets using Go routines.
- Colored terminal output and summary stats.
- Zero external dependencies beyond standard library.
