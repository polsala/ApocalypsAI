package main

import (
    "bufio"
    "fmt"
    "log"
    "net"
    "os"
    "strconv"
    "strings"
    "sync"
    "time"
)

// ---------- Server implementation ----------

type Server struct {
    listener net.Listener
    conns    map[net.Conn]struct{}
    mu       sync.Mutex
}

func NewServer(port int) (*Server, error) {
    ln, err := net.Listen("tcp", ":"+strconv.Itoa(port))
    if err != nil {
        return nil, err
    }
    return &Server{listener: ln, conns: make(map[net.Conn]struct{})}, nil
}

func (s *Server) Start() {
    defer s.listener.Close()
    log.Printf("Server listening on %s", s.listener.Addr())
    for {
        conn, err := s.listener.Accept()
        if err != nil {
            log.Printf("Accept error: %v", err)
            continue
        }
        s.mu.Lock()
        s.conns[conn] = struct{}{}
        s.mu.Unlock()
        go s.handleConn(conn)
    }
}

func (s *Server) broadcast(sender net.Conn, msg string) {
    s.mu.Lock()
    defer s.mu.Unlock()
    for c := range s.conns {
        if _, err := fmt.Fprintln(c, msg); err != nil {
            log.Printf("Write error to %s: %v", c.RemoteAddr(), err)
            c.Close()
            delete(s.conns, c)
        }
    }
}

func (s *Server) handleConn(conn net.Conn) {
    defer func() {
        s.mu.Lock()
        delete(s.conns, conn)
        s.mu.Unlock()
        conn.Close()
    }()
    scanner := bufio.NewScanner(conn)
    for scanner.Scan() {
        line := scanner.Text()
        s.broadcast(conn, line)
    }
    if err := scanner.Err(); err != nil {
        log.Printf("Scanner error from %s: %v", conn.RemoteAddr(), err)
    }
}

// ---------- Client implementation ----------

func runClient(address string, message string) error {
    conn, err := net.Dial("tcp", address)
    if err != nil {
        return err
    }
    defer conn.Close()

    // Send the message
    if _, err := fmt.Fprintln(conn, message); err != nil {
        return err
    }

    // Read any responses (including our own echo) for a short period
    scanner := bufio.NewScanner(conn)
    timeout := time.After(500 * time.Millisecond)
    for {
        select {
        case <-timeout:
            return nil
        default:
            if scanner.Scan() {
                fmt.Println(scanner.Text())
            } else {
                return scanner.Err()
            }
        }
    }
}

// ---------- Main entry point ----------

func printUsage() {
    fmt.Println("Usage:")
    fmt.Println("  nightly-echo-multicast server [port]")
    fmt.Println("  nightly-echo-multicast client <host:port> <message>")
}

func main() {
    if len(os.Args) < 2 {
        printUsage()
        os.Exit(1)
    }
    mode := strings.ToLower(os.Args[1])
    switch mode {
    case "server":
        port := 9000
        if len(os.Args) >= 3 {
            p, err := strconv.Atoi(os.Args[2])
            if err == nil {
                port = p
            }
        }
        srv, err := NewServer(port)
        if err != nil {
            log.Fatalf("Failed to start server: %v", err)
        }
        srv.Start()
    case "client":
        if len(os.Args) < 4 {
            fmt.Println("client mode requires <host:port> and <message>")
            os.Exit(1)
        }
        address := os.Args[2]
        message := strings.Join(os.Args[3:], " ")
        if err := runClient(address, message); err != nil {
            log.Fatalf("Client error: %v", err)
        }
    default:
        printUsage()
        os.Exit(1)
    }
}
