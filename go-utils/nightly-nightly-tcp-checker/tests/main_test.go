package main

import (
    "errors"
    "net"
    "strings"
    "testing"
    "time"
)

// dummyConn implements net.Conn with no‑op methods for testing purposes.
type dummyConn struct{}

func (d *dummyConn) Read(b []byte) (int, error)         { return 0, nil }
func (d *dummyConn) Write(b []byte) (int, error)        { return len(b), nil }
func (d *dummyConn) Close() error                       { return nil }
func (d *dummyConn) LocalAddr() net.Addr                { return nil }
func (d *dummyConn) RemoteAddr() net.Addr               { return nil }
func (d *dummyConn) SetDeadline(t time.Time) error     { return nil }
func (d *dummyConn) SetReadDeadline(t time.Time) error { return nil }
func (d *dummyConn) SetWriteDeadline(t time.Time) error { return nil }

// mockDialer returns a dialer function that succeeds for addresses marked true in the map.
func mockDialer(success map[string]bool) func(network, address string) (net.Conn, error) {
    return func(network, address string) (net.Conn, error) {
        if success[address] {
            return &dummyConn{}, nil
        }
        return nil, errors.New("mock connection refused")
    }
}

func TestCheckHosts(t *testing.T) {
    addrs := []string{"good:80", "bad:1234"}
    dialer := mockDialer(map[string]bool{"good:80": true})
    results := checkHosts(addrs, dialer)
    if len(results) != 2 {
        t.Fatalf("expected 2 results, got %d", len(results))
    }
    if !strings.Contains(results[0], "✅") {
        t.Errorf("expected success emoji for good:80, got %s", results[0])
    }
    if !strings.Contains(results[1], "❌") {
        t.Errorf("expected failure emoji for bad:1234, got %s", results[1])
    }
}
