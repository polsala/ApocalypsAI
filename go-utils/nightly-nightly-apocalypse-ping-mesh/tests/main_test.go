package main

import (
	"testing"
)

// Mock rationale: We test the concurrent runner logic and ensure all nodes return a result without network dependencies.
func TestRunMesh(t *testing.T) {
	nodes := []Node{
		{"Test-Node-1", "127.0.0.1"},
		{"Test-Node-2", "127.0.0.2"},
	}

	results := RunMesh(nodes)

	if len(results) != len(nodes) {
		t.Errorf("Expected %d results, got %d", len(nodes), len(results))
	}

	for _, res := range results {
		if res.Node.Name == "" {
			t.Errorf("Received result with empty node name")
		}
	}
}
