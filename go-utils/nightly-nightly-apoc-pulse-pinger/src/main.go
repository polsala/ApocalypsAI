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

// PingResult holds the outcome of a node ping check
type PingResult struct {
	Target    string
	Connected bool
	Latency   time.Duration
	Error     string
}

// PingTarget checks TCP connection to a given target address with a timeout
func PingTarget(ctx context.Context, target string, timeout time.Duration) PingResult {
	start := time.Now()
	dialer := net.Dialer{Timeout: timeout}
	
	conn, err := dialer.DialContext(ctx, "tcp", target)
	latency := time.Since(start)

	if err != nil {
		return PingResult{
			Target:    target,
			Connected: false,
			Latency:   latency,
			Error:     err.Error(),
		}
	}
	conn.Close()

	return PingResult{
		Target:    target,
		Connected: true,
		Latency:   latency,
	}
}

// CheckAll concurrently checks all targets and returns results
func CheckAll(ctx context.Context, targets []string, timeout time.Duration) []PingResult {
	var wg sync.WaitGroup
	results := make([]PingResult, len(targets))

	for i, t := range targets {
		wg.Add(1)
		go func(idx int, target string) {
			defer wg.Done()
			results[idx] = PingTarget(ctx, target, timeout)
		}(i, t)
	}

	wg.Wait()
	return results
}

func main() {
	targetsFlag := flag.String("targets", "", "Comma-separated list of host:port targets")
	timeoutFlag := flag.Duration("timeout", 2*time.Second, "Timeout duration for each ping")
	flag.Parse()

	if *targetsFlag == "" {
		fmt.Println("Error: -targets flag is required")
		os.Exit(1)
	}

	targets := strings.Split(*targetsFlag, ",")
	fmt.Printf("[*] Pinging %d wasteland nodes...
", len(targets))

	ctx := context.Background()
	results := CheckAll(ctx, targets, *timeoutFlag)

	for _, res := range results {
		if res.Connected {
			fmt.Printf("[ONLINE]  %s responded in %v
", res.Target, res.Latency)
		} else {
			fmt.Printf("[OFFLINE] %s failed: %s
", res.Target, res.Error)
		}
	}
}
