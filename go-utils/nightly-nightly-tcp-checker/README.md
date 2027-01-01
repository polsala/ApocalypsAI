# nightly-tcp-checker

A tiny Go utility that pings a list of `host:port` endpoints concurrently using TCP connections and prints whimsical success or failure emojis.

## Features

- **Concurrent** checks using goroutines and a WaitGroup.
- **Customizable** dialer – the core logic can be unit‑tested with a mock dialer.
- **Whimsical output** – ✅ for reachable, ❌ for unreachable, with latency.

## Installation

```bash
# Clone the repository (or copy the utility folder) and build
git clone https://github.com/polsala/ApocalypsAI.git
cd go-utils/nightly-tcp-checker
go build -o tcp-checker ./src/main.go
```

## Usage

```bash
./tcp-checker example.com:80 192.0.2.1:22 badhost:1234
```

Output example:

```
✅ example.com:80 is alive (12ms)
✅ 192.0.2.1:22 is alive (8ms)
❌ badhost:1234 is unreachable (mock connection refused)
```

If no arguments are supplied, the tool prints a short help message.

## Testing

Run the unit tests with:

```bash
go test ./tests
```

The tests use a mock dialer, so they run offline and deterministically.
