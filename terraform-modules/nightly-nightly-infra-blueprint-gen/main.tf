resource "aws_vpc" "main" {
  cidr_block = var.vpc_cidr_block
  enable_dns_support = true
  enable_dns_hostnames = true

  tags = {
    Name = "apoc-infra-blueprint-vpc"
  }
}

resource "aws_security_group" "web_access" {
  name        = "apoc-infra-blueprint-web-access"
  description = "Allow HTTP and HTTPS inbound traffic"
  vpc_id      = aws_vpc.main.id

  ingress {
    description = "HTTP from anywhere"
    from_port   = 80
    to_port     = 80
    protocol    = "tcp"
    cidr_blocks = ["0.0.0.0/0"]
  }

  ingress {
    description = "HTTPS from anywhere"
    from_port   = 443
    to_port     = 443
    protocol    = "tcp"
    cidr_blocks = ["0.0.0.0/0"]
  }

  egress {
    from_port   = 0
    to_port     = 0
    protocol    = "-1"
    cidr_blocks = ["0.0.0.0/0"]
  }

  tags = {
    Name = "apoc-infra-blueprint-web-access"
  }
}

# Placeholder for a web server resource (e.g., EC2 instance, ECS task, etc.)
# You will need to replace this with your actual web server deployment.
resource "aws_instance" "web_server_placeholder" {
  ami           = "ami-0abcdef1234567890" # Replace with a valid AMI ID for your region
  instance_type = "t2.micro"
  vpc_security_group_ids = [aws_security_group.web_access.id]
  subnet_id     = aws_subnet.public.id # Assuming a public subnet exists or will be created

  tags = {
    Name = "apoc-infra-blueprint-web-server-placeholder"
  }
}

# Placeholder for a public subnet within the VPC
resource "aws_subnet" "public" {
  vpc_id     = aws_vpc.main.id
  cidr_block = "10.0.1.0/24" # Example CIDR block, adjust as needed
  map_public_ip_on_launch = true

  tags = {
    Name = "apoc-infra-blueprint-public-subnet"
  }
}
