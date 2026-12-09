# Mock rationale: Uses a local module test pattern via terraform root module configuration to validate outputs without cloud providers.

terraform {
  required_version = ">= 1.0.0"
}

module "test_bunker_shield" {
  source                    = "../"
  shield_thickness_meters   = 3.0
  emp_hardening_level       = "EXTREME"
  geiger_threshold_sieverts = 0.02
}

output "test_status_check" {
  value = module.test_bunker_shield.shield_status
}

output "test_threshold_check" {
  value = module.test_bunker_shield.geiger_alarm_threshold
}
