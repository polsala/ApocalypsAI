# Bunker Subnet Calculator Terraform Module

When setting up secure subterranean mesh networks across the post-apocalyptic wasteland, overlapping IP subnets are a recipe for utter chaos. This Terraform module calculates and allocates deterministic IPv4 subnets for your bunker outposts.

## Features
- Automatically divides a base CIDR block into bunker-sized subnets.
- Validates input masks and checks for adequate IP space.
- Provides both individual subnet outputs and a clean map for routing tables.

## Usage
```hcl
module "bunker_subnets" {
  source = "./"

  base_cidr   = "10.100.0.0/16"
  subnet_bits = 4
  bunker_names = ["alpha", "bravo", "charlie"]
}
```
