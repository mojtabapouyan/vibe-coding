# MariaDB Setup Guide

## Quick Setup Steps

### 1. Install MariaDB

**Windows:**
```bash
# Using winget
winget install MariaDB.Server

# Or download from: https://mariadb.org/download/
```

**Linux (Ubuntu/Debian):**
```bash
sudo apt-get update
sudo apt-get install mariadb-server
sudo systemctl start mariadb
sudo systemctl enable mariadb
```

**macOS:**
```bash
brew install mariadb
brew services start mariadb
```

### 2. Secure MariaDB Installation (First Time Setup)

```bash
sudo mysql_secure_installation
```

Follow the prompts to:
- Set root password
- Remove anonymous users
- Disallow root login remotely
- Remove test database

### 3. Create Database

**Option A: Using MySQL/MariaDB Command Line**
```bash
mysql -u root -p
```

Then run:
```sql
CREATE DATABASE IF NOT EXISTS datingdb CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
EXIT;
```

**Option B: Using the provided script**
```bash
mysql -u root -p < database-setup.sql
```

### 4. Update Application Configuration

Edit `src/main/resources/application.properties` and update these values:

```properties
# Default configuration (adjust as needed)
spring.datasource.url=jdbc:mariadb://localhost:3306/datingdb
spring.datasource.username=root
spring.datasource.password=your_password_here
```

### 5. Test Connection

Start the Spring Boot application:
```bash
mvn spring-boot:run
```

If you see connection errors, check:
- MariaDB service is running
- Database name is correct
- Username and password are correct
- Port 3306 is accessible

## Connection Troubleshooting

### Check if MariaDB is running

**Windows:**
```bash
# Check service status
sc query mariadb
```

**Linux:**
```bash
sudo systemctl status mariadb
```

**macOS:**
```bash
brew services list
```

### Test connection manually

```bash
mysql -u root -p -h localhost
```

### Common Issues

1. **"Access denied for user"**
   - Verify username and password in `application.properties`
   - Check if user has privileges: `GRANT ALL PRIVILEGES ON datingdb.* TO 'root'@'localhost';`

2. **"Can't connect to MySQL server"**
   - Ensure MariaDB service is running
   - Check if port 3306 is open
   - Verify host is correct (localhost or 127.0.0.1)

3. **"Unknown database 'datingdb'"**
   - Create the database using the steps above
   - Verify database name in connection URL

## Using H2 Instead (Development)

If you want to use H2 embedded database for development:

```bash
mvn spring-boot:run -Dspring-boot.run.profiles=h2
```

This doesn't require any database setup and data will be stored in memory.

