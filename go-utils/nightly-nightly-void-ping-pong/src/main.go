package main

import (
	"context"
	"flag"
	"fmt"
	"math/rand"
	"sync"
	"time"
)

type PingResult struct {
	Round    int
	Duration time.Duration
	Echo     string
	Error    error
}

func PlayVoidMatch(ctx context.Context, rounds int, delay time.Duration, results chan<- PingResult) {
	var wg sync.WaitGroup
	rng := rand.New(rand.NewSource(time.Now().UnixNano()))

	for i := 1; i <= rounds; i++ {
		wg.Add(1)
		go func(r int) {
			defer wg.Done()
			start := time.Now()

			// Simulate jitter and void response time
			jitter := time.Duration(rng.Intn(50)) * time.Millisecond
			select {
			case <-time.After(delay + jitter):
				duration := time.Since(start)
				echos := []string{"pong...", "echo...", "void...", "silence..."}
				echo := echos[rng.Intn(len(echos))]
				results <- PingResult{Round: r, Duration: duration, Echo: echo, Error: nil}
			case <-ctx.Done():
				results <- PingResult{Round: r, Error: ctx.Err()}
			}
		}(i)
	}

	wg.Wait()
	close(results)
}

func main() {
	roundsFlag := flag.Int("rounds", 3, "Number of ping rounds")
	timeoutFlag := flag.Duration("timeout", 1*time.Second, "Timeout duration")
	flag.Parse()

	ctx, cancel := context.WithTimeout(context.Background(), *timeoutFlag)
	defer cancel()

	results := make(chan PingResult, *roundsFlag)
	fmt.Println("Initiating ping-pong match against the Void...")

	go PlayVoidMatch(ctx, *roundsFlag, 50*time.Millisecond, results)

	for res := range results {
		if res.Error != nil {
			fmt.Printf("Round %d: Failed -> %v\n", res.Round, res.Error)
		} else {
			fmt.Printf("Round %d: %s (Latency: %v)\n", res.Round, res.Echo, res.Duration)
		}
	}
}
