package main

import (
    "fmt"
    "net"
    "testing"
    "time"
)

func TestScanPortOpen(t *testing.T) {
    // Start a temporary TCP listener.
    ln, err := net.Listen("tcp", "127.0.0.1:0")
    if err != nil {
        t.Fatalf("failed to start listener: %v", err)
    }
    defer ln.Close()
    addr := ln.Addr().String()
    // addr is like "127.0.0.1:12345"
    host, portStr, err := net.SplitHostPort(addr)
    if err != nil {
        t.Fatalf("invalid listener address: %v", err)
    }
    var port int
    fmt.Sscanf(portStr, "%d", &port)

    // Run ScanPort against the open listener.
    open := ScanPort(host, port, 500*time.Millisecond)
    if !open {
        t.Errorf("expected port %d to be open", port)
    }
}

func TestScanPortClosed(t *testing.T) {
    // Choose a high port unlikely to be open.
    host := "127.0.0.1"
    port := 65534
    open := ScanPort(host, port, 200*time.Millisecond)
    if open {
        t.Errorf("expected port %d to be closed", port)
    }
}
