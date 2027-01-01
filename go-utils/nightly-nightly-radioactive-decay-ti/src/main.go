package main

import (
    "flag"
    "fmt"
    "math"
)

// remainingFraction returns the fraction of material remaining after `elapsed` time units,
// given a half‑life of `halfLife` time units. If halfLife <= 0 the function returns 0.
func remainingFraction(halfLife, elapsed float64) float64 {
    if halfLife <= 0 {
        return 0
    }
    return math.Pow(0.5, elapsed/halfLife)
}

func main() {
    halfLife := flag.Float64("half-life", 0, "Half‑life of the material (same time unit as elapsed)")
    elapsed := flag.Float64("elapsed", 0, "Elapsed time")
    flag.Parse()

    if *halfLife <= 0 {
        fmt.Println("Error: half-life must be > 0")
        return
    }

    fraction := remainingFraction(*halfLife, *elapsed)
    fmt.Printf("Remaining fraction: %.6f\n", fraction)
}
