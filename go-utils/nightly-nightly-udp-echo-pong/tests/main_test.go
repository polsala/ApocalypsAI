package main

import (
    "net"
    "testing"
    "time"
)

// Helper to start the server in a goroutine. It runs until the test ends.
func startTestServer(t *testing.T, port int) {
    t.Helper()
    go func() {
        // Ignore error; if the server fails the test will timeout.
        _ = runServer(port)
    }()
    // Give the server a moment to start.
    time.Sleep(100 * time.Millisecond)
}

func TestPingPong(t *testing.T) {
    port := 9999 // use a high, unlikely port for tests
    startTestServer(t, port)

    // Prepare a UDP client directly (bypassing runClient) to avoid extra logging.
    serverAddr := net.UDPAddr{Port: port, IP: net.ParseIP("127.0.0.1")}
    conn, err := net.DialUDP("udp", nil, &serverAddr)
    if err != nil {
        t.Fatalf("dial error: %v", err)
    }
    defer conn.Close()

    msg := "testmsg"
    _, err = conn.Write([]byte(msg))
    if err != nil {
        t.Fatalf("write error: %v", err)
    }
    conn.SetReadDeadline(time.Now().Add(2 * time.Second))
    buf := make([]byte, 1024)
    n, _, err := conn.ReadFromUDP(buf)
    if err != nil {
        t.Fatalf("read error: %v", err)
    }
    got := string(buf[:n])
    expected := "Pong: " + msg
    if got != expected {
        t.Fatalf("expected %q, got %q", expected, got)
    }
}
