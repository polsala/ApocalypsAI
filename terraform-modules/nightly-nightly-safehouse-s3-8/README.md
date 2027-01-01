# Nightly Safehouse S3

A whimsical Terraform module that provisions a secure S3 bucket for your post‑apocalyptic safe‑house. The bucket has versioning, server‑side encryption, a random pet‑style name, and a lifecycle rule that deletes objects older than 30 days.

## Usage

```hcl
module "safehouse_bucket" {
  source        = "github.com/yourorg/polsala/terraform-modules/nightly-safehouse-s3"
  bucket_prefix = "safehouse"
}
```

## Inputs

- `bucket_prefix` (string, default `"safehouse"`): Prefix for the bucket name.
- `tags` (map(string), default `{}`): Tags to apply to the bucket.

## Outputs

- `bucket_name`: The name of the created bucket.

## Requirements

- Terraform >= 1.0
- AWS provider

## Example

```hcl
module "safehouse_bucket" {
  source        = "github.com/yourorg/polsala/terraform-modules/nightly-safehouse-s3"
  bucket_prefix = "my‑vault"
  tags = {
    Environment = "production"
    Owner       = "apocalypse-team"
  }
}
```

The module will create a bucket named something like `my‑vault‑fluffy‑rabbit`.
