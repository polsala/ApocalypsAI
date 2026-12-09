terraform {
  required_version = ">= 1.0.0"
}

variable "shield_thickness_meters" {
  type    = number
  default = 1.5
}

variable "emp_hardening_level" {
  type    = string
  default = "STANDARD"
}

variable "geiger_threshold_sieverts" {
  type    = number
  default = 0.1
}

resource "null_resource" "radiation_barrier" {
  triggers = {
    thickness = var.shield_thickness_meters
    hardening = var.emp_hardening_level
  }
}

output "shield_status" {
  value = "Bunker radiation shield active with thickness ${var.shield_thickness_meters}m and EMP hardening ${var.emp_hardening_level}."
}

output "geiger_alarm_threshold" {
  value = var.geiger_threshold_sieverts
}
