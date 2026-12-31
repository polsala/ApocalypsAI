# Apocalypse Ping-Pong

A concurrent Go utility designed to ping makeshift wasteland nodes, measure survival response latency, and broadcast encouraging status packets across the local mesh network.

## Usage

```bash
go run src/main.go -nodes=3 -timeout=2s
```

## Running Tests

```bash
go test -v ./tests/...
```
