terraform {
  required_version = ">= 1.0.0"
  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 4.0"
    }
  }
}

variable "bunker_name" {
  type        = string
  description = "Designation name for the bunker network"
  default     = "alpha-shelter"
}

variable "cidr_block" {
  type        = string
  description = "CIDR block for the bunker VPC"
  default     = "10.100.0.0/16"
}

resource "aws_vpc" "bunker_vpc" {
  cidr_block           = var.cidr_block
  enable_dns_hostnames = true
  enable_dns_support   = true

  tags = {
    Name        = "bunker-vpc-${var.bunker_name}"
    Environment = "post-apocalypse"
  }
}

resource "aws_subnet" "inner_sanctum" {
  vpc_id            = aws_vpc.bunker_vpc.id
  cidr_block        = cidrsubnet(var.cidr_block, 8, 1)
  availability_zone = "us-east-1a"

  tags = {
    Name = "bunker-inner-sanctum-${var.bunker_name}"
  }
}

resource "aws_security_group" "mutant_shield" {
  name        = "mutant-shield-${var.bunker_name}"
  description = "Zero-trust firewall rules to keep wasteland hazards out"
  vpc_id      = aws_vpc.bunker_vpc.id

  ingress {
    description = "Secure internal communications"
    from_port   = 443
    to_port     = 443
    protocol    = "tcp"
    cidr_blocks = [aws_vpc.bunker_vpc.cidr_block]
  }

  egress {
    description = "Allow all outward radio transmissions"
    from_port   = 0
    to_port     = 0
    protocol    = "-1"
    cidr_blocks = ["0.0.0.0/0"]
  }

  tags = {
    Name = "mutant-shield-${var.bunker_name}"
  }
}

output "vpc_id" {
  description = "The ID of the bunker VPC"
  value       = aws_vpc.bunker_vpc.id
}

output "security_group_id" {
  description = "The ID of the mutant shield security group"
  value       = aws_security_group.mutant_shield.id
}
