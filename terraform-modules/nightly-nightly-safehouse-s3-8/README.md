# nightly‑safehouse‑s3

A whimsical yet practical Terraform module that creates a **secure S3 bucket** suitable for storing precious post‑apocalyptic data.

## Features

- **Versioning** – never lose a previous version of an object.
- **Server‑side encryption (AES‑256)** – data at rest is encrypted automatically.
- **Lifecycle rule** – objects older than 30 days are automatically deleted, keeping storage costs low.

## Usage

```hcl
module "safehouse" {
  source      = "./nightly-safehouse-s3"
  bucket_name = "my‑post‑apoc‑vault"
}

output "bucket_arn" {
  value = module.safehouse.bucket_arn
}
```

Run the usual Terraform workflow:

```bash
terraform init
terraform apply -var="bucket_name=my‑post‑apoc‑vault"
```

## Testing

A deterministic, offline test is provided under `tests/test_module.sh`. It runs `terraform init`, `validate`, and `plan` against a mock bucket name and asserts that versioning, encryption, and the lifecycle rule are present.
