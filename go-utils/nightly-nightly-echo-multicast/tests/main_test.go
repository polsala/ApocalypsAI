package main

import (
    "bufio"
    "fmt"
    "net"
    "strings"
    "sync"
    "testing"
    "time"
)

// Helper to start a server on a random free port and return its address.
func startTestServer(t *testing.T) (addr string, shutdown func()) {
    ln, err := net.Listen("tcp", "127.0.0.1:0")
    if err != nil {
        t.Fatalf("Failed to listen: %v", err)
    }
    srv := &Server{listener: ln, conns: make(map[net.Conn]struct{})}
    go srv.Start()
    return ln.Addr().String(), func() { ln.Close() }
}

// Helper to connect a client, send a line, and capture all lines received.
func clientCapture(t *testing.T, address string, send string) []string {
    conn, err := net.Dial("tcp", address)
    if err != nil {
        t.Fatalf("Dial error: %v", err)
    }
    // Ensure the connection is closed after test.
    defer conn.Close()

    // Send the line.
    fmt.Fprintln(conn, send)

    // Read for a short window.
    scanner := bufio.NewScanner(conn)
    var lines []string
    timeout := time.After(200 * time.Millisecond)
    for {
        select {
        case <-timeout:
            return lines
        default:
            if scanner.Scan() {
                lines = append(lines, scanner.Text())
            } else {
                return lines
            }
        }
    }
}

func TestBroadcastMultipleClients(t *testing.T) {
    addr, shutdown := startTestServer(t)
    defer shutdown()

    // Connect two clients concurrently.
    var wg sync.WaitGroup
    wg.Add(2)
    var client1Lines, client2Lines []string
    go func() {
        defer wg.Done()
        client1Lines = clientCapture(t, addr, "hello from client1")
    }()
    go func() {
        defer wg.Done()
        client2Lines = clientCapture(t, addr, "hello from client2")
    }()
    wg.Wait()

    // Both clients should have received both messages (order may vary).
    expected := map[string]bool{"hello from client1": true, "hello from client2": true}
    for _, line := range append(client1Lines, client2Lines...) {
        if !expected[line] {
            t.Fatalf("Unexpected line received: %s", line)
        }
        delete(expected, line)
    }
    if len(expected) != 0 {
        t.Fatalf("Missing expected lines: %v", expected)
    }
}

// Ensure the server does not panic when a client disconnects abruptly.
func TestGracefulDisconnect(t *testing.T) {
    addr, shutdown := startTestServer(t)
    defer shutdown()

    conn, err := net.Dial("tcp", addr)
    if err != nil {
        t.Fatalf("Dial error: %v", err)
    }
    // Send a line then close without reading.
    fmt.Fprintln(conn, "temp message")
    conn.Close()

    // Give the server a moment to process the disconnect.
    time.Sleep(100 * time.Millisecond)
    // If we reach here without panic, the test passes.
}
