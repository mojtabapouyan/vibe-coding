# Dating Application

A Spring Boot dating application with REST API and a beautiful web UI featuring an animated heart.

## Features

- **User Management REST API**:
  - Register a new user (POST `/api/users`)
  - Update an existing user (PUT `/api/users/{id}`)
  - Delete a user (DELETE `/api/users/{id}`)
  - Get a user by ID (GET `/api/users/{id}`)
  - Get all users (GET `/api/users`)

- **Beautiful UI**:
  - Animated heart in the center
  - Modern, responsive design
  - Tab-based interface for registration and user listing
  - Form validation and error handling

- **Database Support**:
  - MariaDB (default) - Production-ready database
  - H2 (optional) - Embedded database for development/testing
  - All dependencies managed through Maven

## Technology Stack

- **Backend**: Spring Boot 3.2.0
- **Database**: MariaDB (default) / H2 (optional)
- **Frontend**: HTML, CSS, JavaScript
- **Build Tool**: Maven

## Prerequisites

- Java 17 or higher
- Maven 3.6 or higher
- MariaDB 10.3 or higher (for production)

## Database Setup

### MariaDB in Docker (Recommended)

The easiest way to run MariaDB is using Docker:

1. **Start MariaDB container**:
   ```bash
   docker-compose up -d mariadb
   ```
   
   Or using newer Docker syntax:
   ```bash
   docker compose up -d mariadb
   ```

2. **Verify it's running**:
   ```bash
   docker ps
   ```

3. **The database is automatically created** with these settings:
   - Host: `localhost`
   - Port: `3306`
   - Database: `datingdb`
   - Username: `root`
   - Password: `root`

The application is pre-configured to connect to this setup. See `DOCKER_SETUP.md` for detailed instructions.

### MariaDB Native Installation (Alternative)

If you prefer to install MariaDB directly:

1. **Install MariaDB**:
   - Download from: https://mariadb.org/download/
   - Or use package manager:
     - Windows: `winget install MariaDB.Server`
     - Linux: `sudo apt-get install mariadb-server` (Ubuntu/Debian)
     - macOS: `brew install mariadb`

2. **Start MariaDB service**:
   - Windows: Start MariaDB service from Services
   - Linux: `sudo systemctl start mariadb`
   - macOS: `brew services start mariadb`

3. **Create database**:
   ```sql
   CREATE DATABASE IF NOT EXISTS datingdb CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
   ```

4. **Configure connection** (if needed):
   Edit `src/main/resources/application.properties`:
   ```properties
   spring.datasource.url=jdbc:mariadb://localhost:3306/datingdb
   spring.datasource.username=root
   spring.datasource.password=your_password
   ```

### Using H2 Database (Development/Testing)

To use H2 embedded database instead:
```bash
mvn spring-boot:run -Dspring-boot.run.profiles=h2
```

Or set in `application.properties`:
```properties
spring.profiles.active=h2
```

## How to Run

1. **Start MariaDB in Docker**:
   ```bash
   docker-compose up -d mariadb
   ```

2. **Build the project**:
   ```bash
   mvn clean install
   ```
   
   Or using Maven wrapper:
   ```bash
   .\mvnw.cmd clean install
   ```

3. **Run the application**:
   ```bash
   mvn spring-boot:run
   ```
   
   Or using Maven wrapper:
   ```bash
   .\mvnw.cmd spring-boot:run
   ```
   
   Or with H2 profile (no Docker needed):
   ```bash
   mvn spring-boot:run -Dspring-boot.run.profiles=h2
   ```

4. **Access the application**:
   - Web UI: http://localhost:8080
   - API: http://localhost:8080/api/users

## API Endpoints

### Register User
```
POST /api/users
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "age": 25,
  "bio": "Love traveling and photography"
}
```

### Update User
```
PUT /api/users/{id}
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "age": 26,
  "bio": "Updated bio"
}
```

### Delete User
```
DELETE /api/users/{id}
```

### Get User by ID
```
GET /api/users/{id}
```

### Get All Users
```
GET /api/users
```

## API Response Format

All API responses follow this format:

```json
{
  "success": true,
  "message": "Operation successful",
  "data": { ... },
  "timestamp": "2024-01-01T12:00:00"
}
```

## Project Structure

```
dating-app/
├── src/
│   ├── main/
│   │   ├── java/
│   │   │   └── com/dating/
│   │   │       ├── DatingApplication.java
│   │   │       ├── config/
│   │   │       │   └── WebConfig.java
│   │   │       ├── controller/
│   │   │       │   ├── UserController.java
│   │   │       │   └── GlobalExceptionHandler.java
│   │   │       ├── dto/
│   │   │       │   ├── UserRequest.java
│   │   │       │   └── ApiResponse.java
│   │   │       ├── model/
│   │   │       │   └── User.java
│   │   │       ├── repository/
│   │   │       │   └── UserRepository.java
│   │   │       └── service/
│   │   │           └── UserService.java
│   │   └── resources/
│   │       ├── application.properties
│   │       └── static/
│   │           ├── index.html
│   │           ├── styles.css
│   │           └── script.js
│   └── test/
├── pom.xml
└── README.md
```

## Validation Rules

- **Name**: Required, 2-50 characters
- **Email**: Required, valid email format, unique
- **Age**: Required, between 18-120
- **Bio**: Optional, max 500 characters

## Database Configuration

The application is configured to use **MariaDB** by default. The database connection settings can be modified in `src/main/resources/application.properties`:

```properties
spring.datasource.url=jdbc:mariadb://localhost:3306/datingdb
spring.datasource.username=root
spring.datasource.password=root
```

**Important**: Update the username and password to match your MariaDB installation.

### Switching Between Databases

- **MariaDB (default)**: No profile needed, just ensure MariaDB is running
- **H2 (embedded)**: Use profile `h2`:
  ```bash
  mvn spring-boot:run -Dspring-boot.run.profiles=h2
  ```

## Notes

- The application uses **MariaDB** by default for persistent data storage
- H2 database is available as an optional embedded alternative for development/testing
- Tables are created automatically by Hibernate/JPA on startup (`spring.jpa.hibernate.ddl-auto=update`)
- CORS is enabled for all origins (configured in `UserController`)
- The application follows REST API best practices with proper HTTP status codes and error handling

