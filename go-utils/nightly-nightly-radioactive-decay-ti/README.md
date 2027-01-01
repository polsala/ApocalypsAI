# Radioactive Decay Timer

A tiny Go CLI that calculates the remaining fraction of a radioactive substance given its half‑life and elapsed time.

## Usage

```sh
go run ./src/main.go -half-life 30 -elapsed 15
```

Outputs the remaining fraction (e.g., 0.707107).

## Build

```sh
go build -o decay-timer ./src/main.go
```

## Test

```sh
go test ./tests
```
