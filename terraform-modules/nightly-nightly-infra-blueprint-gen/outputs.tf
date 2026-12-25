output "vpc_id" {
  description = "The ID of the created VPC."
  value       = aws_vpc.main.id
}

output "web_server_placeholder_public_ip" {
  description = "The public IP address of the placeholder web server."
  value       = aws_instance.web_server_placeholder.public_ip
}
