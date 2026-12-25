package main

import (
	"fmt"
	"math/rand"
	"sync"
	"time"
)

type Node struct {
	Name    string
	Address string
}

type PingResult struct {
	Node      Node
	Latency   time.Duration
	Success   bool
	Timestamp time.Time
}

func PingNode(node Node, ch chan<- PingResult, wg *sync.WaitGroup) {
	defer wg.Done()
	start := time.Now()
	
	// Simulate network jitter and random packet loss in the wasteland
	simulatedDelay := time.Duration(rand.Intn(150)+20) * time.Millisecond
	time.Sleep(simulatedDelay)
	
	// 10% chance of packet loss
	success := rand.Float32() > 0.1
	
	ch <- PingResult{
		Node:      node,
		Latency:   time.Since(start),
		Success:   success,
		Timestamp: time.Now(),
	}
}

func RunMesh(nodes []Node) []PingResult {
	var wg sync.WaitGroup
	ch := make(chan PingResult, len(nodes))
	
	for _, node := range nodes {
		wg.Add(1)
		go PingNode(node, ch, &wg)
	}
	
	wg.Wait()
	close(ch)
	
	var results []PingResult
	for res := range ch {
		results = append(results, res)
	}
	return results
}

func main() {
	rand.Seed(time.Now().UnixNano())
	nodes := []Node{
		{"Vault-101", "192.168.1.101"},
		{"Bunker-Alpha", "10.0.0.42"},
		{"Scav-Outpost", "172.16.8.88"},
		{"Relay-Tower-9", "203.0.113.5"},
	}
	
	fmt.Println("Initiating Wasteland Mesh Ping...")
	results := RunMesh(nodes)
	
	for _, r := range results {
		if r.Success {
			fmt.Printf("[ONLINE] Node %s (%s) responded in %v\n", r.Node.Name, r.Node.Address, r.Latency)
		} else {
			fmt.Printf("[OFFLINE] Node %s (%s) timed out\n", r.Node.Name, r.Node.Address)
		}
	}
}
