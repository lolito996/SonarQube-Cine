terraform {
  required_version = ">= 1.1.0"
  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 5.0"
    }
  }
}

provider "aws" {
  region = var.region
}

data "aws_vpc" "default" {
  default = true
}

data "aws_subnets" "default" {
  filter {
    name   = "vpc-id"
    values = [data.aws_vpc.default.id]
  }
}

resource "aws_security_group" "sg" {
  name        = "${var.name_prefix}-sg"
  description = "Acceso SonarQube"
  vpc_id      = data.aws_vpc.default.id

  ingress {
    description = "Allow SSH"
    from_port   = 22
    to_port     = 22
    protocol    = "tcp"
    cidr_blocks = ["0.0.0.0/0"]
  }

  ingress {
    description = "SonarQube"
    from_port   = 9000
    to_port     = 9000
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
    Name = "${var.name_prefix}-sg"
  }
}

data "aws_ami" "ubuntu" {
  most_recent = true
  owners      = ["099720109477"] # Canonical
  filter {
    name   = "name"
    values = ["ubuntu/images/hvm-ssd/ubuntu-jammy-22.04-amd64-server-*"]
  }
}

resource "aws_instance" "sonar" {
  ami                         = data.aws_ami.ubuntu.id
  instance_type               = "t3.micro" # ✅ Free Tier elegible
  subnet_id                   = element(data.aws_subnets.default.ids, 0)
  vpc_security_group_ids      = [aws_security_group.sg.id]
  associate_public_ip_address = true
  key_name                    = "sonar-key"

  root_block_device {
    volume_size = 20
    volume_type = "gp3"
  }

  tags = {
    Name = "${var.name_prefix}-ec2"
  }

  user_data = <<-EOF
    #!/bin/bash
    set -eux

    # Instalar Docker
    apt-get update
    apt-get install -y ca-certificates curl gnupg lsb-release apt-transport-https
    install -m 0755 -d /etc/apt/keyrings
    curl -fsSL https://download.docker.com/linux/ubuntu/gpg | gpg --dearmor -o /etc/apt/keyrings/docker.gpg
    chmod a+r /etc/apt/keyrings/docker.gpg
    echo \
      "deb [arch=$(dpkg --print-architecture) signed-by=/etc/apt/keyrings/docker.gpg] https://download.docker.com/linux/ubuntu \
      $(. /etc/os-release && echo $VERSION_CODENAME) stable" | tee /etc/apt/sources.list.d/docker.list > /dev/null
    apt-get update
    apt-get install -y docker-ce docker-ce-cli containerd.io docker-compose-plugin
    usermod -aG docker ubuntu

    # Configuración de sistema para SonarQube
    sysctl -w vm.max_map_count=262144
    sysctl -w fs.file-max=65536

    # Crear archivo docker-compose
    cat > /home/ubuntu/docker-compose.yml << 'YAML'
    version: "3.8"

    services:
      db:
        image: postgres:13
        container_name: sonar-db
        environment:
          POSTGRES_USER: sonar
          POSTGRES_PASSWORD: sonar
          POSTGRES_DB: sonarqube
        volumes:
          - db_data:/var/lib/postgresql/data
        restart: always

      sonarqube:
        image: sonarqube:lts-community
        container_name: sonarqube
        depends_on:
          - db
        ports:
          - "9000:9000"
        environment:
          SONAR_JDBC_URL: jdbc:postgresql://db:5432/sonarqube
          SONAR_JDBC_USERNAME: sonar
          SONAR_JDBC_PASSWORD: sonar
          SONAR_ES_BOOTSTRAP_CHECKS_DISABLE: "true"
          SONAR_SEARCH_JAVAADDITIONALOPTS: "-Xms64m -Xmx128m"
          SONAR_WEB_JAVAOPTS: "-Xms64m -Xmx128m"
          SONAR_CE_JAVAOPTS: "-Xms64m -Xmx128m"
        deploy:
          resources:
            limits:
              memory: 512M
        ulimits:
          nofile:
            soft: 65536
            hard: 65536
        volumes:
          - sonarqube_data:/opt/sonarqube/data
          - sonarqube_extensions:/opt/sonarqube/extensions
          - sonarqube_logs:/opt/sonarqube/logs
        restart: always


    volumes:
      db_data:
      sonarqube_data:
      sonarqube_extensions:
      sonarqube_logs:
    YAML

    # Ejecutar SonarQube
    chown ubuntu:ubuntu /home/ubuntu/docker-compose.yml
    cd /home/ubuntu
    sudo -u ubuntu docker compose up -d
  EOF
}

