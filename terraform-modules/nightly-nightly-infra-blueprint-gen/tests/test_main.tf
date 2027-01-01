run "apply_and_destroy" {
  command = apply

  # Mock rationale: We are mocking the AWS provider to avoid actual AWS calls during testing.
  # This ensures deterministic and offline test execution.
  provider_config {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 5.0"
      # Mocking the AWS provider to prevent actual API calls
      mock_service {
        # Mocking EC2 service for instance creation
        services = [
          "ec2:DescribeVpcs",
          "ec2:CreateVpc",
          "ec2:DeleteVpc",
          "ec2:DescribeSubnets",
          "ec2:CreateSubnet",
          "ec2:DeleteSubnet",
          "ec2:DescribeSecurityGroups",
          "ec2:CreateSecurityGroup",
          "ec2:DeleteSecurityGroup",
          "ec2:DescribeInstances",
          "ec2:RunInstances",
          "ec2:TerminateInstances",
          "ec2:CreateTags",
          "ec2:DeleteTags"
        ]
      }
    }
  }

  # Mock rationale: Mocking the AWS region to ensure consistent behavior.
  variable_values {
    region = "us-east-1"
  }
}

run "plan_only" {
  command = plan

  # Mock rationale: Mocking the AWS provider for planning.
  provider_config {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 5.0"
      mock_service {
        services = [
          "ec2:DescribeVpcs",
          "ec2:DescribeSubnets",
          "ec2:DescribeSecurityGroups"
        ]
      }
    }
  }

  # Mock rationale: Mocking the AWS region for planning.
  variable_values {
    region = "us-east-1"
  }
}
