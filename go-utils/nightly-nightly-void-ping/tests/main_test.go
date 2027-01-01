package main

import (
	"context"
	"testing"
	"time"
)

// Mock rationale: We test the RunPings and PingTarget logic with offline invalid or loopback targets
// to guarantee deterministic execution without relying on live external networks.

func TestPingTargetFailure(t *testing.T) {
	ctx, cancel := context.WithTimeout(context.Background(), 10*time.Millisecond)
	defer cancel()

	// Use a non-routable IP address for instant failure test
	result := PingTarget(ctx, "10.255.255.1", 10*time.Millisecond)
	if result.Error == nil {
		t.Errorf("Expected error when pinging non-routable address, got nil")
	}
}

func TestRunPingsBatch(t *testing.T) {
	targets := []string{"10.255.255.1"}
	results := RunPings(targets, 2, 5*time.Millisecond)

	if len(results["10.255.255.1"]) != 2 {
		t.Errorf("Expected exactly 2 ping results for the target, got %d", len(results["10.255.255.1"]))
	}
}
