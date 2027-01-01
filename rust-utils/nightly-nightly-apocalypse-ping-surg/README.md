# Apocalypse Ping Surge

A high-performance, concurrent simulated packet ping surge utility written in Rust. Designed for wasteland network diagnostics, latency spike stress-testing, and surviving intermittent satellite links.

## Usage

```bash
cargo run --release -- --targets "10.0.0.1,192.168.1.1,8.8.8.8" --count 5
```

## Testing

Run the built-in deterministic test suite:

```bash
cargo test
```
