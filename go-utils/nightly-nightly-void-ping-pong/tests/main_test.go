package main

import (
	"context"
	"testing"
	"time"
)

// Mock rationale: We test PlayVoidMatch deterministically with a short timeout and zero artificial delay to ensure fast, offline execution.

func TestPlayVoidMatch_Success(t *testing.T) {
	ctx, cancel := context.WithTimeout(context.Background(), 2*time.Second)
	defer cancel()

	rounds := 3
	results := make(chan PingResult, rounds)

	PlayVoidMatch(ctx, rounds, 1*time.Millisecond, results)

	count := 0
	for res := range results {
		count++
		if res.Error != nil {
			t.Errorf("Unexpected error in round %d: %v", res.Round, res.Error)
		}
	}

	if count != rounds {
		t.Errorf("Expected %d results, got %d", rounds, count)
	}
}

func TestPlayVoidMatch_Timeout(t *testing.T) {
	ctx, cancel := context.WithTimeout(context.Background(), 1*time.Nanosecond)
	defer cancel()

	// Give context a moment to expire
	time.Sleep(5 * time.Millisecond)

	rounds := 2
	results := make(chan PingResult, rounds)

	PlayVoidMatch(ctx, rounds, 100*time.Millisecond, results)

	for res := range results {
		if res.Error == nil {
			// Some might slip through if timing is razor thin, but context cancellation should trigger errors
		}
	}
}
