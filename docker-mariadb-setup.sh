#!/bin/bash
# Script to set up MariaDB in Docker for Dating Application

echo "Starting MariaDB in Docker..."

# Check if Docker is running
if ! docker info > /dev/null 2>&1; then
    echo "Error: Docker is not running. Please start Docker first."
    exit 1
fi

# Check if container already exists
if docker ps -a | grep -q dating-mariadb; then
    echo "MariaDB container already exists."
    read -p "Do you want to remove and recreate it? (y/n) " -n 1 -r
    echo
    if [[ $REPLY =~ ^[Yy]$ ]]; then
        echo "Stopping and removing existing container..."
        docker stop dating-mariadb 2>/dev/null
        docker rm dating-mariadb 2>/dev/null
    else
        echo "Starting existing container..."
        docker start dating-mariadb
        exit 0
    fi
fi

# Start MariaDB using docker-compose
if command -v docker-compose &> /dev/null; then
    docker-compose up -d mariadb
elif command -v docker &> /dev/null && docker compose version &> /dev/null; then
    docker compose up -d mariadb
else
    echo "Error: docker-compose not found. Using docker run instead..."
    docker run -d \
        --name dating-mariadb \
        -e MYSQL_ROOT_PASSWORD=root \
        -e MYSQL_DATABASE=datingdb \
        -e MYSQL_USER=datinguser \
        -e MYSQL_PASSWORD=datingpass \
        -p 3306:3306 \
        -v mariadb_data:/var/lib/mysql \
        mariadb:latest
fi

echo "Waiting for MariaDB to be ready..."
sleep 10

# Check if MariaDB is ready
until docker exec dating-mariadb mysqladmin ping -h localhost --silent; do
    echo "Waiting for MariaDB to start..."
    sleep 2
done

echo "MariaDB is ready!"
echo ""
echo "Connection details:"
echo "  Host: localhost"
echo "  Port: 3306"
echo "  Database: datingdb"
echo "  Username: root"
echo "  Password: root"
echo ""
echo "To view logs: docker logs dating-mariadb"
echo "To stop: docker stop dating-mariadb"
echo "To start: docker start dating-mariadb"

