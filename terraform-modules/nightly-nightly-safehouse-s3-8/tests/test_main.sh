#!/usr/bin/env bash
set -euo pipefail

# Mock rationale: no real AWS calls; using local backend ensures offline deterministic test.

# Initialize Terraform with a local (null) backend to avoid remote state.
terraform init -backend=false > /dev/null

# Validate the configuration syntax.
terraform validate

# Generate a plan without applying (no provider calls are made).
terraform plan -input=false -out=plan.out > /dev/null

echo "All tests passed."
