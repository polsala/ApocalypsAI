# Void Ping Pong

A whimsical concurrent Go utility that plays ping-pong against the void, transmitting data packets through parallel channels and measuring both latency and existential echo.

## Usage

```bash
go run src/main.go -rounds 5 -timeout 2s
```

## Running Tests

```bash
go test -v ./tests/...
```
