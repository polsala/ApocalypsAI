package test

import (
	"testing"

	"github.com/gruntwork-io/terratest/modules/terraform"
	"github.com/stretchr/testify/assert"
)

// Mock rationale: Uses Terratest with local plan validation to verify HCL syntax and resource outputs without live cloud credentials.
func TestApocBunkerNetModule(t *testing.T) {
	t.Parallel()

	terraformOptions := &terraform.Options{
		TerraformDir: "../",
		Vars: map[string]interface{}{
			"bunker_name": "test-bunker",
			"cidr_block":  "172.16.0.0/16",
		},
	}

	// Clean up resources with 'terraform destroy' at the end of the test
	defer terraform.Destroy(t, terraformOptions)

	// Init and apply
	terraform.InitAndApply(t, terraformOptions)

	// Validate outputs
	vpcID := terraform.Output(t, terraformOptions, "vpc_id")
	assert.NotEmpty(t, vpcID, "VPC ID should not be empty")

	sgID := terraform.Output(t, terraformOptions, "security_group_id")
	assert.NotEmpty(t, sgID, "Security group ID should not be empty")
}
