package main

import (
    "fmt"
    "net"
    "os"
    "sync"
    "time"
)

// checkHost attempts a TCP connection to the given address using the supplied dialer.
// It returns a formatted string with a whimsical emoji and latency information.
func checkHost(address string, dialer func(network, address string) (net.Conn, error)) string {
    start := time.Now()
    conn, err := dialer("tcp", address)
    duration := time.Since(start)
    if err != nil {
        return fmt.Sprintf("❌ %s is unreachable (%v)", address, err)
    }
    conn.Close()
    return fmt.Sprintf("✅ %s is alive (%.0fms)", address, float64(duration.Milliseconds()))
}

// checkHosts runs checkHost concurrently for each address and returns the results in order.
func checkHosts(addresses []string, dialer func(network, address string) (net.Conn, error)) []string {
    var wg sync.WaitGroup
    results := make([]string, len(addresses))
    for i, addr := range addresses {
        wg.Add(1)
        go func(i int, addr string) {
            defer wg.Done()
            results[i] = checkHost(addr, dialer)
        }(i, addr)
    }
    wg.Wait()
    return results
}

func main() {
    if len(os.Args) < 2 {
        fmt.Println("Usage: tcp-checker <host:port> [host:port] ...")
        os.Exit(1)
    }
    addresses := os.Args[1:]
    results := checkHosts(addresses, net.Dial)
    for _, r := range results {
        fmt.Println(r)
    }
}
