# Multi-Environment Deployment Pipeline

A production-ready multi-environment infrastructure demonstrating DevOps best practices using 
Vagrant 
Docker 
Nginx  
Docker Compose.


## 🎯 Project Overview

This project showcases a complete deployment pipeline with three isolated environments (Development, Staging, Production), each running on separate VMs with containerized applications and load balancing.

### Key Features

- 🖥️ **Multi-VM Infrastructure**: 3 Vagrant-managed VMs simulating real-world environments
- 🐳 **Containerized Deployment**: Docker containers for application isolation
- ⚖️ **Load Balancing**: Nginx reverse proxy with production load balancing (2 containers)
- 🔄 **Environment Isolation**: Separate configs for dev, staging, and production
- 🚀 **Automated Provisioning**: One-command setup and deployment
- 📊 **Interactive Dashboard**: Real-time environment monitoring and health checks

---

## 🏗️ Architecture
```
┌─────────────────────────────────────────────────────────────┐
│                      HOST MACHINE                            │
│                   (Your Computer)                            │
│                                                              │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────────┐  │
│  │   DEV VM     │  │ STAGING VM   │  │  PRODUCTION VM   │  │
│  │ 192.168.56.10│  │192.168.56.11 │  │ 192.168.56.12    │  │
│  │              │  │              │  │                  │  │
│  │ ┌──────────┐ │  │ ┌──────────┐ │  │  ┌──────────┐   │  │
│  │ │  NGINX   │ │  │ │  NGINX   │ │  │  │  NGINX   │   │  │
│  │ │  :80     │ │  │ │  :80     │ │  │  │  :80     │   │  │
│  │ └────┬─────┘ │  │ └────┬─────┘ │  │  └────┬─────┘   │  │
│  │      │       │  │      │       │  │       │         │  │
│  │      ▼       │  │      ▼       │  │    ┌──┴──┐      │  │
│  │ ┌──────────┐ │  │ ┌──────────┐ │  │    ▼     ▼      │  │
│  │ │  Docker  │ │  │ │  Docker  │ │  │  ┌───┐ ┌───┐   │  │
│  │ │Container │ │  │ │Container │ │  │  │Web│ │Web│   │  │
│  │ │  :8080   │ │  │ │  :8080   │ │  │  │ 1 │ │ 2 │   │  │
│  │ │          │ │  │ │          │ │  │  └───┘ └───┘   │  │
│  │ │ HTML/CSS │ │  │ │ HTML/CSS │ │  │  :8081  :8082  │  │
│  │ │   /JS    │ │  │ │   /JS    │ │  │                │  │
│  │ └──────────┘ │  │ └──────────┘ │  │  Load Balanced │  │
│  │              │  │              │  │                  │  │
│  │  1GB RAM     │  │  1GB RAM     │  │   2GB RAM        │  │
│  │  1 CPU       │  │  1 CPU       │  │   2 CPUs         │  │
│  └──────────────┘  └──────────────┘  └──────────────────┘  │
│                                                              │
│  Vagrant manages VirtualBox VMs                             │
│  Docker Compose orchestrates containers                     │
└─────────────────────────────────────────────────────────────┘
```

---

## 🚀 Quick Start

### Prerequisites

- [VirtualBox](https://www.virtualbox.org/) 6.0+
- [Vagrant](https://www.vagrantup.com/) 2.2+
- 4GB+ RAM available
- 10GB+ disk space

### Installation

1. **Clone the repository**
```bash
   git clone https://github.com/Muhammad1Mujahid/multi-env-deployment.git
   cd multi-env-deployment
```

2. **Start all environments**
```bash
   vagrant up
```
   ⏱️ First run takes ~10 minutes (installs Docker, Nginx, builds images)

3. **Access the environments**
   - **Development**: http://192.168.56.10
   - **Staging**: http://192.168.56.11
   - **Production**: http://192.168.56.12

---

## 💻 Usage

### Managing VMs
```bash
# Start all VMs at once
vagrant up

Or

# Start specific VM eg:
vagrant up dev

# Stop all VMs
vagrant halt

or

# Stop specific VM eg:
vagrant halt staging

# Restart with fresh provisioning
vagrant reload --provision

# Destroy all VMs (clean slate)
vagrant destroy -f
```

### Managing Individual Environments
```bash
# SSH into a VM
vagrant ssh dev

# Check running containers
vagrant ssh staging -c "docker ps"

# View application logs
vagrant ssh prod -c "docker logs prod-web-1"

# Restart application
vagrant ssh dev -c "cd /vagrant/configs/dev && docker compose restart"
```

### Deploying Code Changes
```bash
# Rebuild and redeploy dev environment
vagrant ssh dev -c "cd /vagrant/configs/dev && docker compose up -d --build"

# Redeploy all environments
vagrant provision
```

---

## 🎨 Application Features

The deployed web application includes:

- **Environment Badge**: Visual indicator showing which environment you're viewing
- **Server Information**: Real-time display of environment, version, and server details
- **Health Checks**: Interactive health monitoring system
- **Statistics Dashboard**: Request stats and performance metrics
- **Responsive Design**: Works on desktop and mobile
- **Load Balancing Demo**: Production environment shows different container IDs on refresh

---

## 📂 Project Structure	
```
multi-env-deployment/

├── app
│   ├── css
│   │   └── style.css
│   ├── Dockerfile
│   ├── index.html
│   ├── js
│   │   └── app.js
│   └── nginx-container.conf
├── configs
│   ├── dev
│   │   ├── docker-compose.yml
│   │   └── nginx.conf
│   ├── prod
│   │   ├── docker-compose.yml
│   │   └── nginx.conf
│   └── staging
│       ├── docker-compose.yml
│       └── nginx.conf
├── deploy
│   ├── deploy-dev.sh
│   ├── deploy-prod.sh
│   └── deploy-staging.sh
├── docs
│   └── screenshorts
│       ├── demonstration.png
│       ├── Development Badge.png
│       ├── Health Check.png
│       ├── Production Badge .png
│       ├── stagging Badge.png
│       └── Stats.png
├── scripts
│   ├── provision-dev.sh
│   ├── provision-prod.sh
│   └── provision-staging.sh
├── test-connectivity.sh
└── Vagrantfile

11 directories, 25 files
                  
```


---

## 🔧 Configuration Details

### VM Specifications

| Environment | IP             | RAM   | CPUs | Containers |
|-------------|----------------|-------|------|------------|
| Development | 192.168.56.10  | 1GB   | 1    | 1          |
| Staging     | 192.168.56.11  | 1GB   | 1    | 1          |
| Production  | 192.168.56.12  | 2GB   | 2    | 2 (LB)     |


### Environment Variables

Each environment has unique configuration:
```yaml
ENVIRONMENT: [development|staging|production]
APP_VERSION: [version string]
SERVER_IP: [VM IP address]
```

---

## 🧪 Testing

### Manual Testing
```bash
# Test all environments from host
curl http://192.168.56.10  # Dev
curl http://192.168.56.11  # Staging
curl http://192.168.56.12  # Production

# Test load balancing (production)
for i in {1..5}; do 
  curl -s http://192.168.56.12 | grep "server-info"
done
```

### Health Checks

Each environment exposes health endpoints monitored by Nginx.

---

## 🐛 Troubleshooting

### VMs won't start
```bash
# Check VirtualBox is running
VBoxManage --version

# Check for port conflicts
vagrant port dev
```

### Containers not running
```bash
# Check Docker status
vagrant ssh dev -c "sudo systemctl status docker"

# View container logs
vagrant ssh dev -c "docker logs dev-web"

# Rebuild from scratch
vagrant ssh dev -c "cd /vagrant/configs/dev && docker compose down && docker compose up -d --build --force-recreate"
```

### Nginx showing default page
```bash
# Reconfigure Nginx eg:
vagrant ssh staging -c "sudo rm -f /etc/nginx/sites-enabled/default && sudo cp /vagrant/configs/staging/nginx.conf /etc/nginx/sites-available/app && sudo ln -sf /etc/nginx/sites-available/app /etc/nginx/sites-enabled/app && sudo systemctl restart nginx"
```

### Out of memory

Reduce VM memory in `Vagrantfile`:
```ruby
vb.memory = "512"  # Down from 1024
```

---

## 📚 Learning Outcomes

This project demonstrates:

- ✅ Infrastructure as Code (IaC) principles
- ✅ Multi-environment deployment strategies
- ✅ Container orchestration with Docker Compose
- ✅ Reverse proxy configuration
- ✅ Load balancing techniques
- ✅ Environment isolation and configuration management
- ✅ Automated provisioning and deployment

---

## 🚧 Future Enhancements

- [ ] Add CI/CD pipeline (GitHub Actions)
- [ ] Implement blue-green deployment
- [ ] Add SSL/TLS certificates
- [ ] Integrate monitoring (Prometheus + Grafana)
- [ ] Add centralized logging (ELK stack)
- [ ] Database integration (PostgreSQL)
- [ ] Secret management (Vault)
- [ ] Automated testing suite

---

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---



## 👤 Author

Muhammad Mujahid

- GitHub: https://github.com/Muhammad1Mujahid
- LinkedIn: www.linkedin.com/in/muhammad-mujahid-9bb4a12a3



---



**Built with ❤️ for learning DevOps and Cloud Infrastructure**
