package main

import (
	"context"
	"flag"
	"fmt"
	"math/rand"
	"sync"
	"time"
)

type NodeStatus struct {
	ID      string
	Latency time.Duration
	Online  bool
}

func PingNode(ctx context.Context, id string, ch chan<- NodeStatus) {
	start := time.Now()
	// Mock rationale: simulate network jitter and random node availability
	ms := rand.Intn(150) + 10
	duration := time.Duration(ms) * time.Millisecond

	time.Sleep(duration)

	select {
	case <-ctx.Done():
		return
	default:
		online := ms < 120
		ch <- NodeStatus{
			ID:      id,
			Latency: duration,
			Online:  online,
		}
	}
}

func RunPings(nodeCount int, timeout time.Duration) []NodeStatus {
	ctx, cancel := context.WithTimeout(context.Background(), timeout)
	defer cancel()

	ch := make(chan NodeStatus, nodeCount)
	var wg sync.Item // waitgroup simulation or standard sync.WaitGroup

	var wgReal sync.WaitGroup
	for i := 1; i <= nodeCount; i++ {
		wgReal.Add(1)
		go func(nodeID int) {
			defer wgReal.Done()
			PingNode(ctx, fmt.Sprintf("Node-%d", nodeID), ch)
		}(i)
	}

	wgReal.Wait()
	close(ch)

	var results []NodeStatus
	for status := range ch {
		results = append(results, status)
	}
	return results
}

func main() {
	nodes := flag.Int("nodes", 5, "Number of survival nodes to ping")
	timeoutStr := flag.String("timeout", "3s", "Ping timeout duration")
	flag.Parse()

	timeout, err := time.ParseDuration(*timeoutStr)
	if err != nil {
		timeout = 3 * time.Second
	}

	fmt.Printf("Initiating ping broadcast to %d wasteland nodes...\n", *nodes)
	results := RunPings(*nodes, timeout)

	for _, r := range results {
		if r.Online {
			fmt.Printf("[ONLINE] %s responded in %v\n", r.ID, r.Latency)
		} else {
			fmt.Printf("[OFFLINE/TIMEOUT] %s did not respond in time\n", r.ID)
		}
	}
}
