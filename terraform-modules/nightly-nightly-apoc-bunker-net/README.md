# Apocalyptic Bunker Network Terraform Module

Welcome survivor! This Terraform module provisions a secure, isolated VPC network architecture designed specifically for post-apocalyptic underground bunkers and observation outposts.

## Features
- Isolated VPC with strict subnet segmentation (public wasteland vs. private bunker interior)
- Zero-trust security group rules blocking unauthorized mutant traffic
- Encrypted storage defaults and state management placeholders

## Usage
```hcl
module "bunker_network" {
  source = "./terraform-modules/nightly-apoc-bunker-net"

  bunker_name = "sector-7-shelter"
  cidr_block  = "10.42.0.0/16"
}
```
