# Nightly Infra Blueprint Generator

This utility generates a foundational Terraform module for deploying a simple web application. It creates a basic VPC, a security group, and a placeholder for a web server resource.

## Usage

1.  **Clone the repository** and navigate to the `terraform-modules/nightly-infra-blueprint-gen` directory.
2.  **Initialize Terraform**: `terraform init`
3.  **Review the generated plan**: `terraform plan`
4.  **Apply the infrastructure**: `terraform apply`

## What it Generates

*   A new VPC (`main.tf`)
*   A default security group (`main.tf`)
*   A placeholder for a web server resource (e.g., an EC2 instance or a container service) that you can customize (`main.tf`)
*   Variables for customization (`variables.tf`)
*   Outputs for easy access to created resources (`outputs.tf`)

## Customization

Modify the generated `main.tf` file to include your specific web server resources, databases, load balancers, etc. Adjust the `variables.tf` file to parameterize your deployment.

## Testing

This module includes basic integration tests using `terraform test` to ensure the generated resources can be planned and applied without errors. Run `terraform test` in the root of this module directory.
