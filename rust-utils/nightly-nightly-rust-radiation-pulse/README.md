# Radiation Pulse Simulator (nightly-rust-radiation-pulse)

A blazing-fast Rust CLI utility designed for wasteland survivalists to simulate, monitor, and analyze Geiger counter radiation clicks, CPM (counts per minute), and hazard thresholds.

## Features
- High-performance random pulse generation using Poisson distribution approximation.
- Real-time CPM threshold alerting.
- Configurable decay rates and background radiation levels.
- Zero-allocation inner loop for maximum speed during apocalyptic power shortages.

## Usage
```bash
cargo run -- --cpm 150 --threshold 300 --duration 10
```

## Testing
Run cargo tests to verify pulse calculations and alarm triggers.
```bash
cargo test
```
