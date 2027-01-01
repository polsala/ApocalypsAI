package main

import (
	"context"
	"flag"
	"fmt"
	"net"
	"os"
	"strings"
	"sync"
	"time"
)

type PingResult struct {
	Target    string
	Duration  time.Duration
	Error     error
}

func PingTarget(ctx context.Context, target string, timeout time.Duration) PingResult {
	start := time.Now()
	dialer := &net.Dialer{Timeout: timeout}
	
	conn, err := dialer.DialContext(ctx, "tcp", target+":80")
	if err != nil {
		// Fallback to port 443 if port 80 fails
		conn, err = dialer.DialContext(ctx, "tcp", target+":443")
		if err != nil {
			return PingResult{Target: target, Duration: time.Since(start), Error: err}
		}
	}
	if conn != nil {
		conn.Close()
	}
	
	return PingResult{Target: target, Duration: time.Since(start), Error: nil}
}

func RunPings(targets []string, count int, timeout time.Duration) map[string][]PingResult {
	results := make(map[string][]PingResult)
	var mu sync.Mutex
	var wg sync.WaitGroup

	for _, target := range targets {
		target := strings.TrimSpace(target)
		if target == "" {
			continue
		}
		for i := 0; i < count; i++ {
			wg.Add(1)
			go func(t string) {
				defer wg.Done()
				ctx, cancel := context.WithTimeout(context.Background(), timeout)
				defer cancel()

				res := PingTarget(ctx, t, timeout)

				mu.Lock()
				results[t] = append(results[t], res)
				mu.Unlock()
			}(target)
		}
	}
	wg.Wait()
	return results
}

func main() {
	targetsFlag := flag.String("targets", "localhost", "Comma-separated list of target hosts")
	countFlag := flag.Int("count", 3, "Number of probes per target")
	timeoutFlag := flag.Duration("timeout", 2*time.Second, "Timeout duration")
	flag.Parse()

	targets := strings.Split(*targetsFlag, ",")
	fmt.Printf("Initiating Void Ping across %d targets (%d probes each)...\n", len(targets), *countFlag)

	results := RunPings(targets, *countFlag, *timeoutFlag)

	for t, resList := range results {
		fmt.Printf("\nTarget: %s\n", t)
		for _, r := range resList {
			if r.Error != nil {
				fmt.Printf("  [FAIL] %v\n", r.Error)
			} else {
				fmt.Printf("  [OK]   %v\n", r.Duration)
			}
		}
	}
}
