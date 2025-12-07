# Docker MariaDB Setup Guide

This guide explains how to set up and run MariaDB in Docker for the Dating Application.

## Prerequisites

- Docker Desktop installed and running
- Docker Compose (usually included with Docker Desktop)

## Quick Start

### Option 1: Using Docker Compose (Recommended)

1. **Start MariaDB container:**
   ```bash
   docker-compose up -d mariadb
   ```
   
   Or using newer Docker Compose syntax:
   ```bash
   docker compose up -d mariadb
   ```

2. **Verify container is running:**
   ```bash
   docker ps
   ```
   
   You should see `dating-mariadb` container running on port 3306.

3. **Check logs (optional):**
   ```bash
   docker logs dating-mariadb
   ```

### Option 2: Using Setup Scripts

**Windows:**
```bash
docker-mariadb-setup.bat
```

**Linux/macOS:**
```bash
chmod +x docker-mariadb-setup.sh
./docker-mariadb-setup.sh
```

### Option 3: Manual Docker Run

```bash
docker run -d \
  --name dating-mariadb \
  -e MYSQL_ROOT_PASSWORD=root \
  -e MYSQL_DATABASE=datingdb \
  -e MYSQL_USER=datinguser \
  -e MYSQL_PASSWORD=datingpass \
  -p 3306:3306 \
  -v mariadb_data:/var/lib/mysql \
  mariadb:latest
```

## Configuration

The application is pre-configured to connect to MariaDB in Docker with these settings:

- **Host**: `localhost`
- **Port**: `3306`
- **Database**: `datingdb`
- **Username**: `root`
- **Password**: `root`

These match the default values in `docker-compose.yml`. If you change them, update `src/main/resources/application.properties` accordingly.

## Docker Compose Configuration

The `docker-compose.yml` file includes:

- **Image**: `mariadb:latest`
- **Container name**: `dating-mariadb`
- **Port mapping**: `3306:3306`
- **Volume**: Persistent data storage in `mariadb_data` volume
- **Health check**: Automatic health monitoring
- **Auto-initialization**: Database and user created automatically

## Managing the Container

### Start MariaDB
```bash
docker start dating-mariadb
```

### Stop MariaDB
```bash
docker stop dating-mariadb
```

### Restart MariaDB
```bash
docker restart dating-mariadb
```

### View Logs
```bash
docker logs dating-mariadb
```

### View Logs (follow mode)
```bash
docker logs -f dating-mariadb
```

### Remove Container (keeps data volume)
```bash
docker stop dating-mariadb
docker rm dating-mariadb
```

### Remove Container and Data Volume
```bash
docker-compose down -v
```

Or manually:
```bash
docker stop dating-mariadb
docker rm dating-mariadb
docker volume rm vibe-coding_mariadb_data
```

## Connecting to MariaDB

### Using MySQL Client
```bash
docker exec -it dating-mariadb mysql -u root -p
# Password: root
```

### Using External Client
- **Host**: `localhost`
- **Port**: `3306`
- **Username**: `root`
- **Password**: `root`
- **Database**: `datingdb`

## Running the Spring Boot Application

Once MariaDB is running in Docker:

1. **Ensure MariaDB container is running:**
   ```bash
   docker ps | grep dating-mariadb
   ```

2. **Start the Spring Boot application:**
   ```bash
   mvn spring-boot:run
   ```

   Or using Maven wrapper:
   ```bash
   .\mvnw.cmd spring-boot:run
   ```

3. **The application will automatically:**
   - Connect to MariaDB
   - Create the `users` table (if it doesn't exist)
   - Start on http://localhost:8080

## Troubleshooting

### Container won't start
```bash
# Check Docker is running
docker info

# Check for port conflicts
netstat -an | findstr 3306  # Windows
lsof -i :3306                # Linux/macOS

# View container logs
docker logs dating-mariadb
```

### Connection refused errors
- Ensure container is running: `docker ps`
- Check port 3306 is not used by another service
- Verify connection settings in `application.properties`

### Database not found
The database `datingdb` is created automatically when the container starts. If it's missing:
```bash
docker exec -it dating-mariadb mysql -u root -proot -e "CREATE DATABASE IF NOT EXISTS datingdb;"
```

### Reset database
```bash
# Stop and remove container
docker-compose down

# Remove volume (deletes all data)
docker-compose down -v

# Start fresh
docker-compose up -d mariadb
```

## Data Persistence

Data is stored in a Docker volume named `mariadb_data`. This means:
- Data persists even if you stop/remove the container
- Data is shared across container restarts
- To completely reset, remove the volume: `docker-compose down -v`

## Production Considerations

For production, consider:
1. Change default passwords in `docker-compose.yml`
2. Use environment variables for sensitive data
3. Configure proper backup strategy
4. Use Docker secrets or external secret management
5. Configure proper network isolation
6. Set resource limits (CPU, memory)

## Environment Variables

You can override default values using environment variables:

```bash
docker run -d \
  --name dating-mariadb \
  -e MYSQL_ROOT_PASSWORD=your_secure_password \
  -e MYSQL_DATABASE=datingdb \
  -p 3306:3306 \
  mariadb:latest
```

Then update `application.properties` accordingly.

