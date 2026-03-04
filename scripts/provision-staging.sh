#!/bin/bash
echo "=== Setting up STAGING Environment ==="

# Update system
apt-get update

# Install Docker
curl -fsSL https://get.docker.com -o get-docker.sh
sh get-docker.sh
usermod -aG docker vagrant

# Install Nginx
apt-get install -y nginx

# Install Docker Compose
apt-get install -y docker-compose

echo "=== STAGING Environment Ready ==="
