package main

import (
	"bytes"
	"encoding/json"
	"fmt"
	"io/ioutil"
	"log"
	"net/http"
	"os"
	"sync"
	"time"
)

// Config represents the overall configuration for the Cosmic Courier.
type Config struct {
	ListenAddr          string             `json:"listen_addr"`
	DownstreamEndpoints []DownstreamConfig `json:"downstream_endpoints"`
}

// DownstreamConfig represents the configuration for a single downstream endpoint.
type DownstreamConfig struct {
	Name            string `json:"name"`
	URL             string `json:"url"`
	MaxRetries      int    `json:"max_retries"`
	InitialBackoffMs int    `json:"initial_backoff_ms"`
	TimeoutMs       int    `json:"timeout_ms"`
}

// CourierService holds the configuration and HTTP client.
type CourierService struct {
	config    Config
	httpClient *http.Client
}

// NewCourierService creates a new CourierService instance.
func NewCourierService(configPath string) (*CourierService, error) {
	configBytes, err := ioutil.ReadFile(configPath)
	if err != nil {
		return nil, fmt.Errorf("failed to read config file %s: %w", configPath, err)
	}

	var config Config
	if err := json.Unmarshal(configBytes, &config); err != nil {
		return nil, fmt.Errorf("failed to parse config file %s: %w", configPath, err)
	}

	// Initialize a default HTTP client. Individual request timeouts will be set per downstream.
	client := &http.Client{}

	return &CourierService{
		config:    config,
		httpClient: client,
	}, nil
}

// handleSendMessage handles incoming POST requests to /send.
func (cs *CourierService) handleSendMessage(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "Only POST method is supported", http.StatusMethodNotAllowed)
		return
	}

	body, err := ioutil.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "Failed to read request body", http.StatusInternalServerError)
		return
	}
	defer r.Body.Close()

	// Optionally validate JSON, but for a simple relay, just pass it through.
	var msg interface{}
	if err := json.Unmarshal(body, &msg); err != nil {
		http.Error(w, "Invalid JSON payload", http.StatusBadRequest)
		return
	}

	log.Printf("Received message for relay: %s", string(body))

	var wg sync.WaitGroup
	for _, endpoint := range cs.config.DownstreamEndpoints {
		wg.Add(1)
		go func(ep DownstreamConfig, message []byte) {
			defer wg.Done()
			cs.deliverMessageWithRetries(ep, message)
		}(endpoint, body)
	}

	// We don't wait for all deliveries to complete here, as it's an async relay.
	// The client gets an immediate 202 Accepted.
	w.WriteHeader(http.StatusAccepted)
	fmt.Fprint(w, "Message accepted for cosmic delivery.")
}

// deliverMessageWithRetries attempts to deliver a message to a single downstream endpoint with retries.
func (cs *CourierService) deliverMessageWithRetries(ep DownstreamConfig, message []byte) {
	log.Printf("Attempting delivery to %s (%s)", ep.Name, ep.URL)

	backoff := time.Duration(ep.InitialBackoffMs) * time.Millisecond
	for i := 0; i <= ep.MaxRetries; i++ {
		err := cs.deliverMessage(ep, message)
		if err == nil {
			log.Printf("Successfully delivered message to %s", ep.Name)
			return
		}

		log.Printf("Failed to deliver to %s (attempt %d/%d): %v", ep.Name, i+1, ep.MaxRetries+1, err)

		if i < ep.MaxRetries {
			log.Printf("Retrying delivery to %s in %v...", ep.Name, backoff)
			time.Sleep(backoff) // Use actual time.Sleep in production
			backoff *= 2 // Exponential backoff
		}
	}
	log.Printf("Failed to deliver message to %s after %d attempts.", ep.Name, ep.MaxRetries+1)
}

// deliverMessage sends a single HTTP POST request to the downstream endpoint.
func (cs *CourierService) deliverMessage(ep DownstreamConfig, message []byte) error {
	req, err := http.NewRequest(http.MethodPost, ep.URL, bytes.NewBuffer(message))
	if err != nil {
		return fmt.Errorf("failed to create request for %s: %w", ep.Name, err)
	}
	req.Header.Set("Content-Type", "application/json")

	// Create a client with a specific timeout for this request.
	clientWithTimeout := &http.Client{
		Timeout: time.Duration(ep.TimeoutMs) * time.Millisecond,
	}

	resp, err := clientWithTimeout.Do(req)
	if err != nil {
		return fmt.Errorf("HTTP request to %s failed: %w", ep.Name, err)
	}
	defer resp.Body.Close()

	if resp.StatusCode < 200 || resp.StatusCode >= 300 {
		bodyBytes, _ := ioutil.ReadAll(resp.Body)
		return fmt.Errorf("received non-2xx status code %d from %s: %s", resp.StatusCode, ep.Name, string(bodyBytes))
	}

	return nil
}

func main() {
	configPath := os.Getenv("COURIER_CONFIG_PATH")
	if configPath == "" {
		configPath = "config.json" // Default config path
	}

	courier, err := NewCourierService(configPath)
	if err != nil {
		log.Fatalf("Failed to initialize Cosmic Courier: %v", err)
	}

	http.HandleFunc("/send", courier.handleSendMessage)

	log.Printf("Cosmic Courier listening on %s...", courier.config.ListenAddr)
	if err := http.ListenAndServe(courier.config.ListenAddr, nil); err != nil {
		log.Fatalf("Cosmic Courier failed to start: %v", err)
	}
}
