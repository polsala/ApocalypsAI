package main

import (
	"bytes"
	"encoding/json"
	"fmt"
	"io/ioutil"
	"log"
	"net/http"
	"net/http/httptest"
	"os"
	"sync/atomic"
	"testing"
	"time"
)

// Mock rationale: We use httptest.NewServer to create mock downstream HTTP servers
// that simulate various responses (success, failure, delay) without actual network calls.
// This makes tests deterministic and offline.
// We also override time.Sleep for faster, deterministic backoff testing.

// MockableSleep is a function variable that can be overridden for testing.
var MockableSleep = time.Sleep

func TestMain(m *testing.M) {
	// Override time.Sleep for tests to make them faster and deterministic.
	// For this simple case, we'll just make it instant. In a more complex scenario,
	// a mock clock library might be used to advance time explicitly.
	originalSleep := time.Sleep // Store original to restore if needed
	time.Sleep = func(d time.Duration) {
		// log.Printf("Mocked sleep for %v", d) // Uncomment to see mocked sleeps
	}

	exitCode := m.Run()

	// Restore original time.Sleep after tests complete.
	time.Sleep = originalSleep
	os.Exit(exitCode)
}

// TestNewCourierService tests the initialization of the service.
func TestNewCourierService(t *testing.T) {
	// Create a temporary config file
	tempConfigFile := "test_config.json"
	configContent := `{
		"listen_addr": ":8081",
		"downstream_endpoints": [
			{"name": "Test Endpoint", "url": "http://example.com", "max_retries": 1, "initial_backoff_ms": 10, "timeout_ms": 100}
		]
	}`
	err := ioutil.WriteFile(tempConfigFile, []byte(configContent), 0644)
	if err != nil {
		t.Fatalf("Failed to create temp config file: %v", err)
	}
	defer os.Remove(tempConfigFile)

	cs, err := NewCourierService(tempConfigFile)
	if err != nil {
		t.Fatalf("NewCourierService failed: %v", err)
	}

	if cs.config.ListenAddr != ":8081" {
		t.Errorf("Expected listen_addr :8081, got %s", cs.config.ListenAddr)
	}
	if len(cs.config.DownstreamEndpoints) != 1 {
		t.Errorf("Expected 1 downstream endpoint, got %d", len(cs.config.DownstreamEndpoints))
	}
	if cs.config.DownstreamEndpoints[0].Name != "Test Endpoint" {
		t.Errorf("Expected endpoint name 'Test Endpoint', got %s", cs.config.DownstreamEndpoints[0].Name)
	}
}

// TestHandleSendMessageSuccess tests successful delivery to multiple endpoints.
func TestHandleSendMessageSuccess(t *testing.T) {
	// Mock downstream servers
	var alphaCalls atomic.Int32
	alphaServer := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		alphaCalls.Add(1)
		w.WriteHeader(http.StatusOK)
		fmt.Fprint(w, "Alpha received")
	}))
	defer alphaServer.Close()

	var betaCalls atomic.Int32
	betaServer := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		betaCalls.Add(1)
		w.WriteHeader(http.StatusOK)
		fmt.Fprint(w, "Beta received")
	}))
	defer betaServer.Close()

	// Create a temporary config file
	tempConfigFile := "test_config_success.json"
	configContent := fmt.Sprintf(`{
		"listen_addr": ":8082",
		"downstream_endpoints": [
			{"name": "Alpha", "url": "%s/receive", "max_retries": 0, "initial_backoff_ms": 1, "timeout_ms": 100},
			{"name": "Beta", "url": "%s/receive", "max_retries": 0, "initial_backoff_ms": 1, "timeout_ms": 100}
		]
	}`, alphaServer.URL, betaServer.URL)
	err := ioutil.WriteFile(tempConfigFile, []byte(configContent), 0644)
	if err != nil {
		t.Fatalf("Failed to create temp config file: %v", err)
	}
	defer os.Remove(tempConfigFile)

	cs, err := NewCourierService(tempConfigFile)
	if err != nil {
		t.Fatalf("NewCourierService failed: %v", err)
	}

	// Create a test request to the courier
	reqBody := []byte(`{"message": "hello"}`)
	req := httptest.NewRequest(http.MethodPost, "/send", bytes.NewBuffer(reqBody))
	req.Header.Set("Content-Type", "application/json")
	rr := httptest.NewRecorder()

	cs.handleSendMessage(rr, req)

	if rr.Code != http.StatusAccepted {
		t.Errorf("Expected status %d, got %d", http.StatusAccepted, rr.Code)
	}

	// Give some time for goroutines to finish (since handleSendMessage doesn't wait).
	// With time.Sleep mocked to be instant, this effectively yields control to other goroutines.
	time.Sleep(50 * time.Millisecond)

	if alphaCalls.Load() != 1 {
		t.Errorf("Expected Alpha server to be called 1 time, got %d", alphaCalls.Load())
	}
	if betaCalls.Load() != 1 {
		t.Errorf("Expected Beta server to be called 1 time, got %d", betaCalls.Load())
	}
}

// TestHandleSendMessageWithRetries tests delivery with retries.
func TestHandleSendMessageWithRetries(t *testing.T) {
	var callCount atomic.Int32
	mockServer := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		currentCalls := callCount.Add(1)
		if currentCalls <= 2 { // Fail first 2 attempts
			w.WriteHeader(http.StatusInternalServerError)
			fmt.Fprint(w, "Internal Server Error")
			return
		}
		w.WriteHeader(http.StatusOK) // Succeed on 3rd attempt
		fmt.Fprint(w, "Success")
	}))
	defer mockServer.Close()

	tempConfigFile := "test_config_retries.json"
	configContent := fmt.Sprintf(`{
		"listen_addr": ":8083",
		"downstream_endpoints": [
			{"name": "Retry Endpoint", "url": "%s/receive", "max_retries": 2, "initial_backoff_ms": 1, "timeout_ms": 100}
		]
	}`, mockServer.URL)
	err := ioutil.WriteFile(tempConfigFile, []byte(configContent), 0644)
	if err != nil {
		t.Fatalf("Failed to create temp config file: %v", err)
	}
	defer os.Remove(tempConfigFile)

	cs, err := NewCourierService(tempConfigFile)
	if err != nil {
		t.Fatalf("NewCourierService failed: %v", err)
	}

	reqBody := []byte(`{"message": "retry me"}`)
	req := httptest.NewRequest(http.MethodPost, "/send", bytes.NewBuffer(reqBody))
	req.Header.Set("Content-Type", "application/json")
	rr := httptest.NewRecorder()

	cs.handleSendMessage(rr, req)

	if rr.Code != http.StatusAccepted {
		t.Errorf("Expected status %d, got %d", http.StatusAccepted, rr.Code)
	}

	// Wait for delivery goroutine to finish
	time.Sleep(50 * time.Millisecond) // Sufficient with mocked sleep

	// Expected calls: 1 initial + 2 retries = 3 calls total for success
	if callCount.Load() != 3 {
		t.Errorf("Expected mock server to be called 3 times, got %d", callCount.Load())
	}
}

// TestHandleSendMessageFailureAfterRetries tests complete failure after all retries.
func TestHandleSendMessageFailureAfterRetries(t *testing.T) {
	var callCount atomic.Int32
	mockServer := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		callCount.Add(1)
		w.WriteHeader(http.StatusInternalServerError) // Always fail
		fmt.Fprint(w, "Always failing")
	}))
	defer mockServer.Close()

	tempConfigFile := "test_config_fail.json"
	configContent := fmt.Sprintf(`{
		"listen_addr": ":8084",
		"downstream_endpoints": [
			{"name": "Fail Endpoint", "url": "%s/receive", "max_retries": 1, "initial_backoff_ms": 1, "timeout_ms": 100}
		]
	}`, mockServer.URL)
	err := ioutil.WriteFile(tempConfigFile, []byte(configContent), 0644)
	if err != nil {
		t.Fatalf("Failed to create temp config file: %v", err)
	}
	defer os.Remove(tempConfigFile)

	cs, err := NewCourierService(tempConfigFile)
	if err != nil {
		t.Fatalf("NewCourierService failed: %v", err)
	}

	reqBody := []byte(`{"message": "fail me"}`)
	req := httptest.NewRequest(http.MethodPost, "/send", bytes.NewBuffer(reqBody))
	req.Header.Set("Content-Type", "application/json")
	rr := httptest.NewRecorder()

	cs.handleSendMessage(rr, req)

	if rr.Code != http.StatusAccepted {
		t.Errorf("Expected status %d, got %d", http.StatusAccepted, rr.Code)
	}

	// Wait for delivery goroutine to finish
	time.Sleep(50 * time.Millisecond) // Sufficient with mocked sleep

	// Expected calls: 1 initial + 1 retry = 2 calls total
	if callCount.Load() != 2 {
		t.Errorf("Expected mock server to be called 2 times, got %d", callCount.Load())
	}
}

// TestHandleSendMessageTimeout tests delivery with timeout.
func TestHandleSendMessageTimeout(t *testing.T) {
	var callCount atomic.Int32
	mockServer := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		callCount.Add(1)
		time.Sleep(200 * time.Millisecond) // Simulate a long response
		w.WriteHeader(http.StatusOK)
		fmt.Fprint(w, "Too slow")
	}))
	defer mockServer.Close()

	tempConfigFile := "test_config_timeout.json"
	configContent := fmt.Sprintf(`{
		"listen_addr": ":8085",
		"downstream_endpoints": [
			{"name": "Timeout Endpoint", "url": "%s/receive", "max_retries": 0, "initial_backoff_ms": 1, "timeout_ms": 50}
		]
	}`, mockServer.URL) // Timeout is 50ms, server delays 200ms
	err := ioutil.WriteFile(tempConfigFile, []byte(configContent), 0644)
	if err != nil {
		t.Fatalf("Failed to create temp config file: %v", err)
	}
	defer os.Remove(tempConfigFile)

	cs, err := NewCourierService(tempConfigFile)
	if err != nil {
		t.Fatalf("NewCourierService failed: %v", err)
	}

	reqBody := []byte(`{"message": "timeout me"}`)
	req := httptest.NewRequest(http.MethodPost, "/send", bytes.NewBuffer(reqBody))
	req.Header.Set("Content-Type", "application/json")
	rr := httptest.NewRecorder()

	cs.handleSendMessage(rr, req)

	if rr.Code != http.StatusAccepted {
		t.Errorf("Expected status %d, got %d", http.StatusAccepted, rr.Code)
	}

	// Wait for delivery goroutine to finish
	time.Sleep(50 * time.Millisecond) // Sufficient with mocked sleep

	// Expected calls: 1 initial attempt, which times out. No retries configured.
	if callCount.Load() != 1 {
		t.Errorf("Expected mock server to be called 1 time, got %d", callCount.Load())
	}
}

// TestHandleSendMessageInvalidJson tests handling of invalid JSON input.
func TestHandleSendMessageInvalidJson(t *testing.T) {
	// No downstream servers needed as the error should occur before delivery attempts.
	tempConfigFile := "test_config_invalid_json.json"
	configContent := `{
		"listen_addr": ":8086",
		"downstream_endpoints": []
	}`
	err := ioutil.WriteFile(tempConfigFile, []byte(configContent), 0644)
	if err != nil {
		t.Fatalf("Failed to create temp config file: %v", err)
	}
	defer os.Remove(tempConfigFile)

	cs, err := NewCourierService(tempConfigFile)
	if err != nil {
		t.Fatalf("NewCourierService failed: %v", err)
	}

	reqBody := []byte(`{"message": "invalid json"`) // Malformed JSON
	req := httptest.NewRequest(http.MethodPost, "/send", bytes.NewBuffer(reqBody))
	req.Header.Set("Content-Type", "application/json")
	rr := httptest.NewRecorder()

	cs.handleSendMessage(rr, req)

	if rr.Code != http.StatusBadRequest {
		t.Errorf("Expected status %d for invalid JSON, got %d", http.StatusBadRequest, rr.Code)
	}
	expectedBody := "Invalid JSON payload\n"
	if rr.Body.String() != expectedBody {
		t.Errorf("Expected body \"%s\", got \"%s\"", expectedBody, rr.Body.String())
	}
}
