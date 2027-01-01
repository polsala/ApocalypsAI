# Nightly Radio Broadcast Scheduler

A lightweight Go service that pretends to be a post‑apocalypse radio station. It continuously rotates a list of quirky broadcast messages and serves the current one over HTTP.

## Features

- Concurrent rotation of messages every configurable interval (default 10 seconds).
- HTTP endpoint `GET /broadcast` returns the current message as JSON.
- HTTP endpoint `POST /next` forces an immediate rotation.
- Zero external dependencies – just the Go standard library.

## Build

```bash
# Clone the repository (or copy the utility folder) and build
cd utils/go-utils/nightly-radio-broadcast-scheduler
go build -o radio-scheduler ./src/main.go
```

## Run

```bash
# Run with default settings (port 8080, rotate every 10s)
./radio-scheduler
```

You can override defaults with environment variables:

- `PORT` – port number (e.g., `PORT=9090`)
- `INTERVAL` – rotation interval in seconds (e.g., `INTERVAL=5`)

## API

- `GET /broadcast`
  - **Response**: `{ "message": "<current broadcast>" }`
- `POST /next`
  - **Response**: `{ "message": "<new broadcast>" }`

## Test

```bash
go test ./tests/...
```

The test suite spins up the server in‑process and verifies the endpoints behave as expected.

---

*Enjoy the static‑sounding vibes of a world that never stopped broadcasting.*
