package main

import (
    "encoding/json"
    "net/http"
    "net/http/httptest"
    "testing"
    "time"
)

func TestBroadcastEndpoints(t *testing.T) {
    // Use a short interval to avoid waiting in tests
    msgs := []string{"msg1", "msg2", "msg3"}
    b := NewBroadcaster(msgs, 1*time.Hour) // rotation disabled for test
    server := httptest.NewServer(b)
    defer server.Close()

    // Helper to fetch /broadcast
    fetch := func() string {
        resp, err := http.Get(server.URL + "/broadcast")
        if err != nil {
            t.Fatalf("GET /broadcast failed: %v", err)
        }
        defer resp.Body.Close()
        var data map[string]string
        if err := json.NewDecoder(resp.Body).Decode(&data); err != nil {
            t.Fatalf("decode failed: %v", err)
        }
        return data["message"]
    }

    // Helper to POST /next
    advance := func() string {
        resp, err := http.Post(server.URL+"/next", "application/json", nil)
        if err != nil {
            t.Fatalf("POST /next failed: %v", err)
        }
        defer resp.Body.Close()
        var data map[string]string
        if err := json.NewDecoder(resp.Body).Decode(&data); err != nil {
            t.Fatalf("decode failed: %v", err)
        }
        return data["message"]
    }

    // Initial broadcast should be first message
    first := fetch()
    if first != "msg1" {
        t.Fatalf("expected first message 'msg1', got %s", first)
    }

    // Advance once, should get second message
    second := advance()
    if second != "msg2" {
        t.Fatalf("expected second message 'msg2', got %s", second)
    }

    // Broadcast now should reflect the new current message
    cur := fetch()
    if cur != "msg2" {
        t.Fatalf("expected current message 'msg2', got %s", cur)
    }

    // Advance twice more, should wrap around to first message
    _ = advance() // moves to msg3
    wrap := advance() // wraps to msg1
    if wrap != "msg1" {
        t.Fatalf("expected wrap-around message 'msg1', got %s", wrap)
    }
}
