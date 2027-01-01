package main

import (
    "testing"
    "time"
)

func TestPinger_Mock(t *testing.T) {
    // Mock latency based on host name length (for deterministic testing)
    mock := func(host string) (time.Duration, error) {
        return time.Duration(len(host)) * 10 * time.Millisecond, nil
    }
    p := &Pinger{Ping: mock}
    dur, err := p.PingHost("alpha")
    if err != nil {
        t.Fatalf("unexpected error: %v", err)
    }
    expected := 5 * 10 * time.Millisecond // "alpha" length is 5
    if dur != expected {
        t.Fatalf("expected %v, got %v", expected, dur)
    }
}
