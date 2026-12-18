package main

import (
    "fmt"
    "net"
    "os"
    "strconv"
    "strings"
    "sync"
    "time"
)

type PingResult struct {
    Host    string
    Latency time.Duration
    Err     error
}

type PingFunc func(host string, timeout time.Duration) (time.Duration, error)

// defaultPing performs a TCP connection to the given host with a timeout.
func defaultPing(host string, timeout time.Duration) (time.Duration, error) {
    start := time.Now()
    conn, err := net.DialTimeout("tcp", host, timeout)
    if err != nil {
        return 0, err
    }
    conn.Close()
    return time.Since(start), nil
}

// PingHost uses the supplied PingFunc (real or mocked) to measure latency.
func PingHost(host string, timeout time.Duration, ping PingFunc) PingResult {
    latency, err := ping(host, timeout)
    return PingResult{Host: host, Latency: latency, Err: err}
}

// Summarize creates a human‑readable summary of ping results.
func Summarize(results []PingResult) string {
    var success []time.Duration
    var failed []string
    for _, r := range results {
        if r.Err == nil {
            success = append(success, r.Latency)
        } else {
            failed = append(failed, r.Host)
        }
    }
    if len(success) == 0 {
        return fmt.Sprintf("All %d hosts failed.\n", len(results))
    }
    min, max, sum := success[0], success[0], time.Duration(0)
    for _, d := range success {
        if d < min {
            min = d
        }
        if d > max {
            max = d
        }
        sum += d
    }
    avg := sum / time.Duration(len(success))
    return fmt.Sprintf("Ping stats: min=%s avg=%s max=%s, %d succeeded, %d failed.\n", min, avg, max, len(success), len(failed))
}

func main() {
    if len(os.Args) < 2 {
        fmt.Println("Usage: ping-sweeper <host1,host2,...> [timeout_seconds]")
        os.Exit(1)
    }
    hosts := strings.Split(os.Args[1], ",")
    timeoutSec := 2
    if len(os.Args) >= 3 {
        if t, err := strconv.Atoi(os.Args[2]); err == nil && t > 0 {
            timeoutSec = t
        }
    }
    timeout := time.Duration(timeoutSec) * time.Second

    var wg sync.WaitGroup
    results := make([]PingResult, len(hosts))
    for i, h := range hosts {
        wg.Add(1)
        go func(idx int, host string) {
            defer wg.Done()
            results[idx] = PingHost(host, timeout, defaultPing)
        }(i, h)
    }
    wg.Wait()
    fmt.Print(Summarize(results))
}
