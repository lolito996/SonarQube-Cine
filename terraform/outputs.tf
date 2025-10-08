output "public_ip" {
  value = aws_instance.sonar.public_ip
}

output "sonarqube_url" {
  value = "http://${aws_instance.sonar.public_ip}:9000"
}
