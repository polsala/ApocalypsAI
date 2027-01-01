package main

import (
    "bufio"
    "io"
    "net"
    "os/exec"
    "strconv"
    "strings"
    "testing"
    "time"
)

// startTestServer launches the server binary in a goroutine with the given config.
func startTestServer(t *testing.T, port int, latencyMs int, lossPct int) {
    t.Helper()
    // Build the binary first.
    cmd := exec.Command("go", "build", "-o", "quantum-echo-test", "../src/main.go")
    if out, err := cmd.CombinedOutput(); err != nil {
        t.Fatalf("Failed to build test binary: %v, output: %s", err, string(out))
    }
    // Run the binary.
    serverCmd := exec.Command("./quantum-echo-test", "-port", strconv.Itoa(port), "-latency", strconv.Itoa(latencyMs), "-loss", strconv.Itoa(lossPct))
    if err := serverCmd.Start(); err != nil {
        t.Fatalf("Failed to start server: %v", err)
    }
    // Give the server a moment to start.
    time.Sleep(100 * time.Millisecond)
    t.Cleanup(func() {
        serverCmd.Process.Kill()
        serverCmd.Wait()
    })
}

func TestEchoNoLatencyNoLoss(t *testing.T) {
    port := 9090
    startTestServer(t, port, 0, 0)
    conn, err := net.Dial("tcp", "localhost:"+strconv.Itoa(port))
    if err != nil {
        t.Fatalf("Dial error: %v", err)
    }
    defer conn.Close()
    msg := "Hello, quantum!"
    _, err = conn.Write([]byte(msg))
    if err != nil {
        t.Fatalf("Write error: %v", err)
    }
    // Read response.
    resp := make([]byte, len(msg))
    _, err = io.ReadFull(conn, resp)
    if err != nil {
        t.Fatalf("ReadFull error: %v", err)
    }
    if string(resp) != msg {
        t.Fatalf("Expected %q, got %q", msg, string(resp))
    }
}

func TestEchoWithLoss(t *testing.T) {
    port := 9091
    // 100% loss means the server will never echo back.
    startTestServer(t, port, 0, 100)
    conn, err := net.Dial("tcp", "localhost:"+strconv.Itoa(port))
    if err != nil {
        t.Fatalf("Dial error: %v", err)
    }
    defer conn.Close()
    msg := "Will it echo?"
    _, err = conn.Write([]byte(msg))
    if err != nil {
        t.Fatalf("Write error: %v", err)
    }
    // Set a short read deadline to avoid hanging.
    conn.SetReadDeadline(time.Now().Add(200 * time.Millisecond))
    reader := bufio.NewReader(conn)
    line, err := reader.ReadString('\n')
    if err == nil {
        // If we got data, ensure it's not the original message (since loss should drop it).
        if strings.TrimSpace(line) == msg {
            t.Fatalf("Unexpected echo despite 100%% loss")
        }
    } else if !strings.Contains(err.Error(), "i/o timeout") {
        t.Fatalf("Unexpected error: %v", err)
    }
}
