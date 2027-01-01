variable "bunker_name" {
  type    = string
  default = "shelter-omega"
}

variable "radiation_shielding_tier" {
  type    = string
  default = "heavy"
}

variable "max_survivors" {
  type    = number
  default = 42
}

resource "null_resource" "atmosphere_scrubber" {
  triggers = {
    bunker = var.bunker_name
    tier   = var.radiation_shielding_tier
  }
}

resource "null_resource" "radiation_shield" {
  triggers = {
    survivors = var.max_survivors
  }
}

output "bunker_status" {
  value = "Bunker ${var.bunker_name} is online with ${var.radiation_shielding_tier} shielding for up to ${var.max_survivors} survivors."
}
