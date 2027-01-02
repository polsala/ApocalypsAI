# Radiation Shield Integrity Service

Welcome survivor! The `nightly-docker-radiation-shield` is a lightweight containerized microservice that monitors the quantum lead-plating and electromagnetic seal of your subterranean bunker.

## Features
- Deterministic radiation leakage calculations based on seismic decay and battery levels.
- Built-in health check endpoint for automated bunker defense systems.
- Zero external dependencies beyond standard Python libraries.

## Running with Docker
```bash
# Build the container
docker build -t radiation-shield .

# Run the service on port 8080
docker run -p 8080:8080 radiation-shield
```

## Testing
Run the test suite locally:
```bash
python3 -m unittest tests/test_shield.py
```
