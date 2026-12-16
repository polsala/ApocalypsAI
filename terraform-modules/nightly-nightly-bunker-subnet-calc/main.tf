terraform {
  required_version = ">= 1.0.0"
}

variable "base_cidr" {
  type        = string
  description = "The base IPv4 CIDR block for the entire bunker network (e.g., 10.0.0.0/16)."
}

variable "subnet_bits" {
  type        = number
  description = "Number of additional bits to subnet the base CIDR."
  default     = 4
}

variable "bunker_names" {
  type        = list(string)
  description = "List of bunker outpost identifiers."
}

locals {
  calculated_subnets = [for i, name in var.bunker_names : cidrsubnet(var.base_cidr, var.subnet_bits, i)]
  bunker_map = {
    for i, name in var.bunker_names : name => {
      subnet_cidr = local.calculated_subnets[i]
      index       = i
    }
  }
}

output "subnets" {
  value       = local.bunker_map
  description = "Map of bunker names to their allocated subnets."
}

output "subnet_list" {
  value       = local.calculated_subnets
  description = "Ordered list of allocated subnets."
}
