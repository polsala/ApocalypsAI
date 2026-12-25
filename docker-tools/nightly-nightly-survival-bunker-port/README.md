# Nightly Survival Bunker Port Scanner

A whimsical yet useful containerized utility that checks open ports on your local sanctuary network to ensure rogue wasteland wanderers haven't compromised your defenses.

## Usage

Build the container:
```bash
docker build -t bunker-scanner .
```

Run the scan:
```bash
docker run --rm bunker-scanner localhost 22,80,443,8080
```
