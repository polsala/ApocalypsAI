package main

import (
    "flag"
    "fmt"
    "net"
    "strings"
    "sync"
    "time"
)

type job struct {
    host string
    port int
}

// ScanPort attempts to connect to host:port within timeout.
// Returns true if the connection succeeds.
func ScanPort(host string, port int, timeout time.Duration) bool {
    address := fmt.Sprintf("%s:%d", host, port)
    conn, err := net.DialTimeout("tcp", address, timeout)
    if err != nil {
        return false
    }
    conn.Close()
    return true
}

func worker(jobs <-chan job, wg *sync.WaitGroup, timeout time.Duration) {
    defer wg.Done()
    for j := range jobs {
        if ScanPort(j.host, j.port, timeout) {
            fmt.Printf("✨ Open portal found at %s:%d ✨\n", j.host, j.port)
        }
    }
}

func main() {
    hostsFlag := flag.String("hosts", "", "Comma‑separated list of hostnames or IPs")
    portsFlag := flag.String("ports", "", "Comma‑separated list of ports")
    timeoutFlag := flag.Int("timeout", 1, "Connection timeout in seconds")
    workersFlag := flag.Int("workers", 100, "Number of concurrent workers")
    flag.Parse()

    if *hostsFlag == "" || *portsFlag == "" {
        fmt.Println("Both -hosts and -ports must be provided")
        flag.Usage()
        return
    }

    hostList := strings.Split(*hostsFlag, ",")
    portStrs := strings.Split(*portsFlag, ",")
    var ports []int
    for _, p := range portStrs {
        var port int
        fmt.Sscanf(p, "%d", &port)
        ports = append(ports, port)
    }

    jobs := make(chan job, len(hostList)*len(ports))
    var wg sync.WaitGroup
    timeout := time.Duration(*timeoutFlag) * time.Second

    for i := 0; i < *workersFlag; i++ {
        wg.Add(1)
        go worker(jobs, &wg, timeout)
    }

    for _, h := range hostList {
        for _, p := range ports {
            jobs <- job{host: strings.TrimSpace(h), port: p}
        }
    }
    close(jobs)
    wg.Wait()
}
