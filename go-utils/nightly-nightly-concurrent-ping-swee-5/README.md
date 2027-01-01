# nightly-concurrent-ping-sweeper

A tiny Go utility that pings multiple hosts **concurrently** and prints a quick latency summary.

## Features
- Accepts a comma‑separated list of host:port entries (e.g. `example.com:80,google.com:443`).
- Performs a TCP‑connect “ping” with a configurable timeout.
- Runs each ping in its own goroutine for maximum speed.
- Summarises min/avg/max latency and reports how many hosts succeeded vs failed.

## Installation
```bash
# Clone the repository (or copy the generated folder) and build
git clone https://github.com/polsala/ApocalypsAI.git
cd utils/nightly-concurrent-ping-sweeper
go build -o ping-sweeper ./src/main.go
```

## Usage
```bash
./ping-sweeper "example.com:80,google.com:443" 3
```
- First argument: comma‑separated hosts (required).
- Second argument: timeout in seconds per host (optional, default 2).

### Example output
```
Ping stats: min=23ms avg=45ms max=78ms, 2 succeeded, 0 failed.
```

## Testing
The utility ships with deterministic unit tests that mock the network layer, so no external connectivity is required.
```bash
go test ./tests
```

## License
MIT © ApocalypsAI community
