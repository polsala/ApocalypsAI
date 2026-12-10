# UDP Echo Pong

A whimsical concurrent UDP echo‑pong service and client written in Go. Use it to test network latency, firewall rules, or just have fun sending "ping" and receiving "Pong: ping".

## Usage

Build:

```
go build -o udp-pong ./src
```

Run server:

```
./udp-pong -mode=serve -port=9000
```

Run client:

```
./udp-pong -mode=ping -port=9000 -msg="hello"
```

The client will print the response from the server.

## Tests

```
go test ./...
```
