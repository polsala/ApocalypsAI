# Nightly Safehouse S3

Creates an S3 bucket named with a random pet name, versioning enabled, server‑side encryption (AES256), and a lifecycle rule that expires objects after 30 days. Useful for storing post‑apocalyptic logs, backups, or supplies.

## Usage

```hcl
module "safehouse_s3" {
  source = "git::https://github.com/polsala/ApocalypsAI.git//terraform-modules/nightly-safehouse-s3"
}
```

### Outputs

- `bucket_name` – The name of the created bucket.
- `bucket_arn`  – The ARN of the created bucket.

## Requirements

- Terraform >= 1.0
- AWS provider credentials configured (e.g., via environment variables or shared config)

## Testing

Run the validation script:

```bash
bash tests/validate.sh
```

If the script prints `✅ Terraform configuration is valid.` the module passed the basic syntax check.
