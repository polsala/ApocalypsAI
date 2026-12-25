# nightly-portal-ping

A whimsical concurrent port scanner that reports open portals across the network.

## Overview

`nightly-portal-ping` scans multiple hosts and ports in parallel and prints a magical message for each open port.

## Installation

```sh
go build -o nightly-portal-ping ./src
```

## Usage

```sh
./nightly-portal-ping -hosts=example.com,localhost -ports=80,443
```

## How it works

- Parses comma‑separated host and port lists.
- Launches a worker pool (default 100 workers) that attempts to connect to each host:port.
- Prints `✨ Open portal found at host:port ✨` for successful connections.

## Testing

```sh
go test ./tests
```
