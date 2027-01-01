# nightly-quantum-echo

`nightly-quantum-echo` is a tiny Go utility that runs a TCP echo server with a twist: it can inject artificial latency and random packet loss, mimicking the fickle nature of quantum communication.  It is useful for developers who need to test how their client‑side code behaves under unreliable network conditions.

## Features

- **Concurrent** handling of multiple client connections.
- Configurable **latency** (in milliseconds) added before each echo.
- Configurable **packet‑loss** probability (0‑100%).
- Simple command‑line flags, no external dependencies.

## Installation

```bash
# Clone the repository (or copy the generated folder) and build
git clone https://github.com/your-org/ApocalypsAI.git
cd go-utils/nightly-quantum-echo
go build -o quantum-echo ./src/main.go
```

## Usage

```bash
# Start the server on port 9000 with 200ms latency and 10% packet loss
./quantum-echo -port 9000 -latency 200 -loss 10
```

### Flags

- `-port` (int, default `8080`): TCP port to listen on.
- `-latency` (int, default `0`): Artificial delay in milliseconds before echoing data back.
- `-loss` (int, default `0`): Percentage of packets to drop (0‑100).

## Example

```bash
# In one terminal, start the server
./quantum-echo -port 9001 -latency 100 -loss 20

# In another terminal, use netcat to talk to it
$ echo "Hello, quantum world!" | nc localhost 9001
# You may see the message echoed back, delayed, or occasionally dropped.
```

## Testing

Run the bundled Go tests with:

```bash
go test ./tests
```

The tests start the server in‑process and verify echo behavior under different configurations.
