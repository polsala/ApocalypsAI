# Wasteland Radiation Pulse Filter

A blazing-fast Rust utility designed to ingest raw Geiger-Müller counter streams, filter out anomalous cosmic background spikes, and calculate moving averages of radiation intensity across shelter sectors.

## Usage

```bash
cargo run -- --threshold 50.0 --input telemetry.csv
```

## Features
- Zero-allocation inner filtering loop
- Deterministic mock data ingestion for offline testing
- Instantaneous hazard level classification
