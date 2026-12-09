package main

import (
    "encoding/json"
    "log"
    "net/http"
    "os"
    "strconv"
    "sync"
    "time"
)

type Broadcaster struct {
    messages []string
    idx      int
    mu       sync.RWMutex
    ticker   *time.Ticker
}

func NewBroadcaster(msgs []string, interval time.Duration) *Broadcaster {
    b := &Broadcaster{messages: msgs, idx: 0}
    b.ticker = time.NewTicker(interval)
    go func() {
        for range b.ticker.C {
            b.next()
        }
    }()
    return b
}

func (b *Broadcaster) current() string {
    b.mu.RLock()
    defer b.mu.RUnlock()
    return b.messages[b.idx]
}

func (b *Broadcaster) next() string {
    b.mu.Lock()
    defer b.mu.Unlock()
    b.idx = (b.idx + 1) % len(b.messages)
    return b.messages[b.idx]
}

func (b *Broadcaster) ServeHTTP(w http.ResponseWriter, r *http.Request) {
    switch r.Method {
    case http.MethodGet:
        if r.URL.Path != "/broadcast" {
            http.NotFound(w, r)
            return
        }
        resp := map[string]string{"message": b.current()}
        json.NewEncoder(w).Encode(resp)
    case http.MethodPost:
        if r.URL.Path != "/next" {
            http.NotFound(w, r)
            return
        }
        newMsg := b.next()
        resp := map[string]string{"message": newMsg}
        json.NewEncoder(w).Encode(resp)
    default:
        http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
    }
}

func main() {
    // Default configuration
    port := "8080"
    intervalSec := 10

    if p := os.Getenv("PORT"); p != "" {
        port = p
    }
    if i := os.Getenv("INTERVAL"); i != "" {
        if v, err := strconv.Atoi(i); err == nil && v > 0 {
            intervalSec = v
        }
    }

    msgs := []string{
        "Welcome to the Wasteland Wave, where the static never sleeps.",
        "Remember: the sun is just a distant memory, but hope is louder than any siren.",
        "Today's weather: 100% chance of dust storms with a sprinkle of nostalgia.",
        "If you hear a whisper, it's probably just the wind... or a secret.",
        "Stay tuned for the next broadcast, if the batteries hold out.",
    }

    broadcaster := NewBroadcaster(msgs, time.Duration(intervalSec)*time.Second)
    http.Handle("/", broadcaster)

    log.Printf("Radio scheduler listening on :%s (rotate every %ds)\n", port, intervalSec)
    if err := http.ListenAndServe(":"+port, nil); err != nil {
        log.Fatalf("server failed: %v", err)
    }
}
