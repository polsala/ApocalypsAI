package main

import (
    "fmt"
    "net"
    "os"
    "sync"
    "time"
)

type PingFunc func(host string) (time.Duration, error)

type Pinger struct {
    Ping    PingFunc
    Timeout time.Duration
}

func defaultPing(host string) (time.Duration, error) {
    start := time.Now()
    conn, err := net.DialTimeout("tcp", fmt.Sprintf("%s:80", host), 2*time.Second)
    if err != nil {
        return 0, err
    }
    conn.Close()
    return time.Since(start), nil
}

func (p *Pinger) PingHost(host string) (time.Duration, error) {
    if p.Ping != nil {
        return p.Ping(host)
    }
    return defaultPing(host)
}

func main() {
    if len(os.Args) < 2 {
        fmt.Println("Usage: portal-ping <host1> [host2 ...]")
        os.Exit(1)
    }
    hosts := os.Args[1:]
    timeout := 2 * time.Second
    pinger := &Pinger{Timeout: timeout}
    var wg sync.WaitGroup
    results := make(map[string]string)
    var mu sync.Mutex
    for _, h := range hosts {
        wg.Add(1)
        go func(host string) {
            defer wg.Done()
            dur, err := pinger.PingHost(host)
            mu.Lock()
            defer mu.Unlock()
            if err != nil {
                results[host] = "✖"
            } else {
                results[host] = dur.Truncate(time.Millisecond).String()
            }
        }(h)
    }
    wg.Wait()
    fmt.Printf("%-20s %s\n", "host", "latency")
    for _, h := range hosts {
        fmt.Printf("%-20s %s\n", h, results[h])
    }
}
