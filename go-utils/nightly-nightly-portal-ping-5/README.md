# nightly-portal-ping

A whimsical concurrent ping utility that checks the latency to a list of hosts, presenting results as if opening portals to other dimensions.

## Usage

```sh
go run ./src/main.go example.com google.com
```

Outputs:

```
host               latency
example.com        23ms
google.com         12ms
```

## Features

- Concurrent probing of multiple hosts.
- Configurable timeout.
- Friendly, themed output.

## Testing

```sh
go test ./tests
```
