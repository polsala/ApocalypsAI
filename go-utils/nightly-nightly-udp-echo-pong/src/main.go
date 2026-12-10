package main

import (
    "flag"
    "fmt"
    "log"
    "net"
    "os"
    "strings"
    "time"
)

func main() {
    mode := flag.String("mode", "serve", "Mode to run: serve or ping")
    port := flag.Int("port", 9000, "UDP port to listen on or send to")
    msg := flag.String("msg", "ping", "Message to send in ping mode")
    flag.Parse()

    switch strings.ToLower(*mode) {
    case "serve":
        if err := runServer(*port); err != nil {
            log.Fatalf("server error: %v", err)
        }
    case "ping":
        resp, err := runClient(*port, *msg)
        if err != nil {
            log.Fatalf("client error: %v", err)
        }
        fmt.Println(resp)
    default:
        fmt.Fprintf(os.Stderr, "unknown mode: %s\n", *mode)
        os.Exit(1)
    }
}

func runServer(port int) error {
    addr := net.UDPAddr{Port: port, IP: net.ParseIP("0.0.0.0")}
    conn, err := net.ListenUDP("udp", &addr)
    if err != nil {
        return err
    }
    defer conn.Close()
    log.Printf("UDP Echo Pong server listening on %s", addr.String())
    buf := make([]byte, 1024)
    for {
        n, clientAddr, err := conn.ReadFromUDP(buf)
        if err != nil {
            return err
        }
        received := string(buf[:n])
        response := fmt.Sprintf("Pong: %s", received)
        _, err = conn.WriteToUDP([]byte(response), clientAddr)
        if err != nil {
            return err
        }
    }
}

func runClient(port int, message string) (string, error) {
    serverAddr := net.UDPAddr{Port: port, IP: net.ParseIP("127.0.0.1")}
    conn, err := net.DialUDP("udp", nil, &serverAddr)
    if err != nil {
        return "", err
    }
    defer conn.Close()
    _, err = conn.Write([]byte(message))
    if err != nil {
        return "", err
    }
    conn.SetReadDeadline(time.Now().Add(2 * time.Second))
    buf := make([]byte, 1024)
    n, _, err := conn.ReadFromUDP(buf)
    if err != nil {
        return "", err
    }
    return string(buf[:n]), nil
}
