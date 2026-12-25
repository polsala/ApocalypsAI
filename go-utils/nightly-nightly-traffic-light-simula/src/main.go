package main

import (
    "flag"
    "fmt"
    "sort"
)

type LightState string

const (
    Green  LightState = "GREEN"
    Yellow LightState = "YELLOW"
    Red    LightState = "RED"
)

type Event struct {
    Intersection int
    State        LightState
    Tick         int
}

// Simulate returns a deterministic list of events for the given configuration.
func Simulate(numIntersections, cycles, green, yellow, red int) []Event {
    var events []Event
    cycleLen := green + yellow + red
    for i := 1; i <= numIntersections; i++ {
        for c := 0; c < cycles; c++ {
            start := c * cycleLen
            events = append(events,
                Event{i, Green, start},
                Event{i, Yellow, start + green},
                Event{i, Red, start + green + yellow},
            )
        }
    }
    sort.Slice(events, func(a, b int) bool {
        if events[a].Tick == events[b].Tick {
            return events[a].Intersection < events[b].Intersection
        }
        return events[a].Tick < events[b].Tick
    })
    return events
}

func main() {
    intersections := flag.Int("intersections", 1, "Number of intersections")
    cycles := flag.Int("cycles", 1, "Number of cycles per intersection")
    green := flag.Int("green", 3, "Green light duration (ticks)")
    yellow := flag.Int("yellow", 1, "Yellow light duration (ticks)")
    red := flag.Int("red", 2, "Red light duration (ticks)")
    flag.Parse()

    events := Simulate(*intersections, *cycles, *green, *yellow, *red)
    for _, e := range events {
        fmt.Printf("[%d] Intersection %d: %s\n", e.Tick, e.Intersection, e.State)
    }
}
