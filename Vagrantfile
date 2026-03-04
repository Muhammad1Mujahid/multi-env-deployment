# -*- mode: ruby -*-
# vi: set ft=ruby :

Vagrant.configure("2") do |config|
  # Use Ubuntu 22.04 for all VMs
  config.vm.box = "ubuntu/jammy64"

  # Development Environment
  config.vm.define "dev" do |dev|
    dev.vm.hostname = "dev-server"
    dev.vm.network "private_network", ip: "192.168.56.10"
    dev.vm.provider "virtualbox" do |vb|
      vb.memory = "1024"
      vb.cpus = 1
      vb.name = "dev-environment"
    end
    # Provision script for dev
    dev.vm.provision "shell", path: "scripts/provision-dev.sh"
  end

  # Staging Environment
  config.vm.define "staging" do |staging|
    staging.vm.hostname = "staging-server"
    staging.vm.network "private_network", ip: "192.168.56.11"
    staging.vm.provider "virtualbox" do |vb|
      vb.memory = "1024"
      vb.cpus = 1
      vb.name = "staging-environment"
    end
    staging.vm.provision "shell", path: "scripts/provision-staging.sh"
  end

  # Production Environment
  config.vm.define "prod" do |prod|
    prod.vm.hostname = "prod-server"
    prod.vm.network "private_network", ip: "192.168.56.12"
    prod.vm.provider "virtualbox" do |vb|
      vb.memory = "2048"
      vb.cpus = 2
      vb.name = "prod-environment"
    end
    prod.vm.provision "shell", path: "scripts/provision-prod.sh"
  end
end
