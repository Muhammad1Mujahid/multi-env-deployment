#!/bin/bash
cd /vagrant/configs/staging
docker-compose up -d --build

# Configure Nginx
sudo cp /vagrant/configs/staging/nginx.conf /etc/nginx/sites-available/app
sudo ln -sf /etc/nginx/sites-available/app /etc/nginx/sites-enabled/
sudo nginx -t && sudo systemctl reload nginx

echo "✅ STAGING deployed successfully!"
echo "Access at: http://192.168.56.11"
