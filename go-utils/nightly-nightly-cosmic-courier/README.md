# Nightly Cosmic Courier

The Nightly Cosmic Courier is a robust and whimsical message relay service designed for the unpredictable inter-dimensional networks of the ApocalypsAI universe. It accepts messages via a local HTTP endpoint and concurrently attempts to deliver them to multiple configured downstream services, even if those services are experiencing "temporal distortions" or "cosmic interference" (i.e., network unreliability).

It features:
- Concurrent delivery attempts to multiple endpoints.
- Configurable retries with exponential backoff.
- Configurable timeouts for each delivery attempt.
- Detailed logging of delivery outcomes.

## Usage

1.  **Configure the Courier:**
    Create a `config.json` file in the same directory as the executable (or specify its path via `COURIER_CONFIG_PATH` environment variable).
    Example `config.json`:
    ```json
    {
      "listen_addr": ":8080",
      "downstream_endpoints": [
        {
          "name": "Temporal Nexus Alpha",
          "url": "http://localhost:9001/receive",
          "max_retries": 3,
          "initial_backoff_ms": 100,
          "timeout_ms": 500
        },
        {
          "name": "Void Gate Beta",
          "url": "http://localhost:9002/receive",
          "max_retries": 2,
          "initial_backoff_ms": 200,
          "timeout_ms": 1000
        }
      ]
    }
    ```

2.  **Run the Courier:**
    ```bash
    go run src/main.go
    # Or build and run:
    # go build -o cosmic-courier src/main.go
    # ./cosmic-courier
    ```
    The courier will start listening on the configured address (default `localhost:8080`).

3.  **Send a Message:**
    Send a `POST` request to the `/send` endpoint with your message payload in the request body. The courier expects a JSON body.

    ```bash
    curl -X POST -H "Content-Type: application/json" \
         -d '{"subject": "Urgent Temporal Anomaly Report", "data": {"anomaly_id": "TA-734", "severity": "Critical"}}' \
         http://localhost:8080/send
    ```
    The courier will respond with a `202 Accepted` if it successfully received the message for processing, or an error if the request was malformed.

## Development

### Prerequisites
- Go (1.18 or higher)

### Build
```bash
go build -o cosmic-courier src/main.go
```

### Test
```bash
go test ./tests/...
```

## Configuration Details

- `listen_addr`: The address and port the courier service will listen on (e.g., `":8080"`).
- `downstream_endpoints`: An array of objects, each defining a downstream service:
    - `name`: A human-readable name for the endpoint.
    - `url`: The full URL to send messages to.
    - `max_retries`: The maximum number of times to retry sending a message if it fails.
    - `initial_backoff_ms`: The initial delay in milliseconds before the first retry. Subsequent retries use exponential backoff (e.g., `initial_backoff_ms * 2`, `initial_backoff_ms * 4`, etc.).
    - `timeout_ms`: The timeout in milliseconds for a single HTTP request to this endpoint.

## How it works (The Whimsy)

The Cosmic Courier employs advanced "Temporal Packet Reshaping" and "Void-Adaptive Routing" algorithms. When you send a message, it's fragmented into "Chronal Shards" and dispatched concurrently through various "Dimensional Conduits" to reach its intended recipients. If a conduit is unstable, the courier attempts to re-route the shard through a "Temporal Echo Chamber" (retry) until it successfully arrives or all conduits are deemed impassable.
