#!/usr/bin/env bash
set -e

# Initialize Terraform without a remote backend (offline validation only)
terraform init -backend=false > /dev/null

# Validate the configuration syntax
terraform validate

echo "✅ Terraform configuration is valid."
