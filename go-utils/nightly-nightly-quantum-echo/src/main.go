package main

import (
    "flag"
    "fmt"
    "io"
    "log"
    "math/rand"
    "net"
    "sync"
    "time"
)

// Config holds server parameters.
type Config struct {
    Port    int
    Latency time.Duration
    Loss    float64 // probability [0.0, 1.0]
}

func main() {
    // Parse command‑line flags.
    port := flag.Int("port", 8080, "TCP port to listen on")
    latencyMs := flag.Int("latency", 0, "Artificial latency in milliseconds before echoing")
    lossPct := flag.Int("loss", 0, "Packet loss percentage (0‑100)")
    flag.Parse()

    cfg := Config{
        Port:    *port,
        Latency: time.Duration(*latencyMs) * time.Millisecond,
        Loss:    float64(*lossPct) / 100.0,
    }

    addr := fmt.Sprintf(":%d", cfg.Port)
    listener, err := net.Listen("tcp", addr)
    if err != nil {
        log.Fatalf("Failed to listen on %s: %v", addr, err)
    }
    defer listener.Close()
    log.Printf("Quantum Echo server listening on %s (latency=%dms, loss=%.0f%%)", addr, *latencyMs, *lossPct)

    var wg sync.WaitGroup
    for {
        conn, err := listener.Accept()
        if err != nil {
            log.Printf("Accept error: %v", err)
            continue
        }
        wg.Add(1)
        go handleConnection(conn, cfg, &wg)
    }
    // Note: In practice we would handle graceful shutdown and wg.Wait().
}

func handleConnection(conn net.Conn, cfg Config, wg *sync.WaitGroup) {
    defer wg.Done()
    defer conn.Close()
    buf := make([]byte, 4096)
    for {
        n, err := conn.Read(buf)
        if err != nil {
            if err != io.EOF {
                log.Printf("Read error: %v", err)
            }
            return
        }
        // Simulate latency.
        if cfg.Latency > 0 {
            time.Sleep(cfg.Latency)
        }
        // Simulate packet loss.
        if cfg.Loss > 0 && rand.Float64() < cfg.Loss {
            // Drop this packet silently.
            continue
        }
        _, writeErr := conn.Write(buf[:n])
        if writeErr != nil {
            log.Printf("Write error: %v", writeErr)
            return
        }
    }
}
