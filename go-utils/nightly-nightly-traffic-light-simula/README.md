# Traffic Light Simulator

A tiny Go CLI that simulates traffic lights for multiple intersections concurrently. It runs a deterministic simulation (no real waiting) and prints events with timestamps, useful for learning goroutine patterns.

## Build

```sh
go build -o traffic-light ./src
```

## Usage

```sh
./traffic-light -intersections 3 -cycles 2 -green 3 -yellow 1 -red 2
```

The program prints lines like:

```
[0] Intersection 1: GREEN
[0] Intersection 2: GREEN
[0] Intersection 3: GREEN
[3] Intersection 1: YELLOW
[3] Intersection 2: YELLOW
[3] Intersection 3: YELLOW
[4] Intersection 1: RED
[4] Intersection 2: RED
[4] Intersection 3: RED
...
```

## Testing

```sh
go test ./...
```

The simulation is deterministic, making it easy to write reliable unit tests.
