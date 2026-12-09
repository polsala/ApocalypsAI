package main

import (
	"context"
	"net"
	"testing"
	"time"
)

// Mock rationale: Spin up a temporary local TCP listener to verify concurrent pinging and timeout behavior without network access.
func TestPingTargetSuccess(t *testing.T) {
	listener, err := net.Listen("tcp", "127.0.0.1:0")
	if err != nil {
		t.Fatalf("Failed to create mock listener: %v", err)
	}
	defer listener.Close()

	addr := listener.Addr().String()

	ctx := context.Background()
	result := PingTarget(ctx, addr, 1*time.Second)

	if !result.Connected {
		t.Errorf("Expected target %s to be connected, got error: %s", addr, result.Error)
	}
}

func TestPingTargetTimeout(t *testing.T) {
	// Use a non-routable IP address to force a guaranteed timeout
	// Mock rationale: 192.0.2.0/24 is TEST-NET-1, guaranteed not to respond.
	ctx := context.Background()
	result := PingTarget(ctx, "192.0.2.1:80", 50*time.Millisecond)

	if result.Connected {
		Errorf("Expected connection to fail due to timeout, but succeeded")
	}
}

func TestCheckAllConcurrency(t *testing.T) {
	listener, err := net.Listen("tcp", "127.0.0.1:0")
	if err != nil {
		t.Fatalf("Failed to create mock listener: %v", err)
	}
	defer listener.Close()

	addr := listener.Addr().String()
	targets := []string{addr, "192.0.2.1:80"}

	ctx := context.Background()
	results := CheckAll(ctx, targets, 100*time.Millisecond)

	if len(results) != 2 {
		t.Errorf("Expected 2 results, got %d", len(results))
	}
}
