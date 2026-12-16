# Mock rationale: Testing subnet CIDR generation and output consistency offline without cloud provider dependencies.

test "subnet_allocation_basic" {
  command = plan

  variables {
    base_cidr    = "192.168.0.0/16"
    subnet_bits  = 8
    bunker_names = ["vault-101", "citadel"]
  }

  assert {
    condition     = output.subnets["vault-101"].subnet_cidr == "192.168.0.0/24"
    error_message = "Vault-101 subnet mismatch."
  }

  assert {
    condition     = output.subnets["citadel"].subnet_cidr == "192.168.1.0/24"
    error_message = "Citadel subnet mismatch."
  }
}
