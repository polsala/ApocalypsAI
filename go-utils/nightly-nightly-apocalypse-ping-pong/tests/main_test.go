package main

import (
	"testing"
	"time"
)

func TestRunPingsDeterministic(f *testing.T) {
	// Mock rationale: test concurrent runner with fixed small count and generous timeout
	nodes := 3
	timeout := 2 * time.Second

	results := RunPings(nodes, timeout)

	if len(results) != nodes {
		f.Fatalf("Expected %d results, got %d", nodes, len(results))
	}

	for _, r := range results {
		if r.ID == "" {
			f.Errorf("Node status missing ID: %+v", r)
		}
	}
}
