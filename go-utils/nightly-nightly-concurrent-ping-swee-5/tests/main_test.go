package main

import (
    "fmt"
    "testing"
    "time"
)

// mockPingFactory returns a PingFunc that yields predefined latencies or errors.
func mockPingFactory(latencies map[string]time.Duration, errs map[string]error) PingFunc {
    return func(host string, timeout time.Duration) (time.Duration, error) {
        if err, ok := errs[host]; ok {
            return 0, err
        }
        if d, ok := latencies[host]; ok {
            return d, nil
        }
        return 0, fmt.Errorf("unknown host %s", host)
    }
}

func TestSummarizeMixed(t *testing.T) {
    lat := map[string]time.Duration{
        "a.com:80": 50 * time.Millisecond,
        "b.com:80": 120 * time.Millisecond,
    }
    errMap := map[string]error{
        "c.com:80": fmt.Errorf("timeout"),
    }
    ping := mockPingFactory(lat, errMap)

    hosts := []string{"a.com:80", "b.com:80", "c.com:80"}
    results := make([]PingResult, len(hosts))
    for i, h := range hosts {
        results[i] = PingHost(h, 1*time.Second, ping)
    }
    summary := Summarize(results)
    expected := "Ping stats: min=50ms avg=85ms max=120ms, 2 succeeded, 1 failed.\n"
    if summary != expected {
        t.Fatalf("expected %q, got %q", expected, summary)
    }
}
