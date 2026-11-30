package main

import (
    "math"
    "testing"
)

// floatEquals checks equality within a tiny epsilon to avoid floating‑point noise.
func floatEquals(a, b float64) bool {
    const epsilon = 1e-9
    return math.Abs(a-b) < epsilon
}

func TestRemainingFraction(t *testing.T) {
    tests := []struct {
        halfLife float64
        elapsed  float64
        want     float64
    }{
        {halfLife: 10, elapsed: 0, want: 1},
        {halfLife: 10, elapsed: 10, want: 0.5},
        {halfLife: 10, elapsed: 20, want: 0.25},
        {halfLife: 5, elapsed: 5, want: 0.5},
        {halfLife: 5, elapsed: 2.5, want: math.Sqrt(0.5)},
    }

    for _, tt := range tests {
        got := remainingFraction(tt.halfLife, tt.elapsed)
        if !floatEquals(got, tt.want) {
            t.Errorf("remainingFraction(%v,%v) = %v, want %v", tt.halfLife, tt.elapsed, got, tt.want)
        }
    }
}
