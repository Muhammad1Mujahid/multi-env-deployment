#!/bin/bash
cd /vagrant/configs/prod
docker-compose up -d --build

# Configure Nginx
sudo cp /vagrant/configs/prod/nginx.conf /etc/nginx/sites-available/app
sudo ln -sf /etc/nginx/sites-available/app /etc/nginx/sites-enabled/
sudo nginx -t && sudo systemctl reload nginx

echo "✅ PRODUCTION deployed successfully!"
echo "Access at: http://192.168.56.12"
