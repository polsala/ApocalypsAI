#!/usr/bin/env bash
set -e

# Initialise Terraform without a remote backend (offline only)
terraform init -backend=false > /dev/null

# Validate configuration syntax
terraform validate

# Run a plan with a mock bucket name and capture output
plan_output=$(terraform plan -no-color -input=false -var="bucket_name=test‑safehouse‑bucket")

# Ensure versioning is enabled
if ! echo "$plan_output" | grep -q "versioning"; then
  echo "❌ Versioning block not found"
  exit 1
fi

# Ensure server‑side encryption is configured
if ! echo "$plan_output" | grep -q "server_side_encryption_configuration"; then
  echo "❌ Encryption block not found"
  exit 1
fi

# Ensure lifecycle rule for 30‑day expiration exists
if ! echo "$plan_output" | grep -q "lifecycle_rule"; then
  echo "❌ Lifecycle rule block not found"
  exit 1
fi

echo "✅ All checks passed"
exit 0
