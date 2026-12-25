# Post-Apocalyptic Bunker Terraform Module

Provision a secure, redundant cloud bunker environment with zero-trust networking, redundant power reserves, and autonomous atmosphere scrubbers.

## Usage

```hcl
module "bunker" {
  source = "./"
  bunker_name = "shelter-alpha"
  radiation_shielding_tier = "heavy"
  max_survivors = 50
}
```

## Inputs

- `bunker_name`: Identifier for the underground shelter.
- `radiation_shielding_tier`: Shielding grade (light, medium, heavy).
- `max_survivors`: Capacity limit for life support provisioning.
