# nightly-echo-multicast

A tiny Go program that can act as a **multicast echo server** and a simple client.

## What it does
- **Server mode** (`nightly-echo-multicast server [port]`) listens for TCP connections.
- Any line received from a client is broadcast to **all** currently connected clients (including the sender).
- **Client mode** (`nightly-echo-multicast client <host>:<port> <message>`) connects, sends a single line, prints any lines received from the server, then exits.

The server is fully concurrent, using goroutines and a mutex‑protected slice of connections.

## Build
```bash
go build -o nightly-echo-multicast ./src/main.go
```

## Run the server
```bash
./nightly-echo-multicast server 9000   # defaults to 9000 if omitted
```

## Run a client
```bash
./nightly-echo-multicast client localhost:9000 "Hello, world!"
```

Open multiple terminals and run the client command; each message you send will appear in every other client.

## Testing
The repository includes a deterministic test suite that starts the server on a random free port, connects two clients, sends a message from one, and verifies the other receives it.

```bash
go test ./tests
```

## License
MIT © ApocalypsAI
