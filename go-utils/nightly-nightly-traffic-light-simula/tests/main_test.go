package main

import (
    "reflect"
    "testing"
)

func TestSimulateSimple(t *testing.T) {
    // Mock rationale: deterministic parameters ensure predictable output.
    events := Simulate(2, 1, 2, 1, 1)
    expected := []Event{
        {1, Green, 0},
        {2, Green, 0},
        {1, Yellow, 2},
        {2, Yellow, 2},
        {1, Red, 3},
        {2, Red, 3},
    }
    if !reflect.DeepEqual(events, expected) {
        t.Fatalf("expected %v, got %v", expected, events)
    }
}
