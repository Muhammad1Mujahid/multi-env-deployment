#!/bin/bash
cd /vagrant/configs/dev
docker-compose up -d --build

# Configure Nginx
sudo cp /vagrant/configs/dev/nginx.conf /etc/nginx/sites-available/app
sudo ln -sf /etc/nginx/sites-available/app /etc/nginx/sites-enabled/
sudo nginx -t && sudo systemctl reload nginx

echo "✅ DEV deployed successfully!"
echo "Access at: http://192.168.56.10"
