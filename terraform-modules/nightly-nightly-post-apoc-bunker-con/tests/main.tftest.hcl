run "verify_bunker_defaults" {
  command = plan

  # Mock rationale: Validates default bunker initialization parameters without live cloud credentials.
  assert {
    condition     = var.bunker_name == "shelter-omega"
    error_message = "Default bunker name mismatch."
  }

  assert {
    condition     = var.max_survivors == 42
    error_message = "Default survivor capacity mismatch."
  }
}

run "verify_custom_bunker" {
  command = plan

  variables {
    bunker_name              = "bastion-zero"
    radiation_shielding_tier = "extreme"
    max_survivors            = 100
  }

  assert {
    condition     = var.bunker_name == "bastion-zero"
    error_message = "Custom bunker name failed."
  }
}
