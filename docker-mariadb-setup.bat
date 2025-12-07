@echo off
REM Script to set up MariaDB in Docker for Dating Application (Windows)

echo Starting MariaDB in Docker...

REM Check if Docker is running
docker info >nul 2>&1
if errorlevel 1 (
    echo Error: Docker is not running. Please start Docker Desktop first.
    pause
    exit /b 1
)

REM Check if container already exists
docker ps -a | findstr dating-mariadb >nul 2>&1
if %errorlevel% == 0 (
    echo MariaDB container already exists.
    set /p recreate="Do you want to remove and recreate it? (y/n): "
    if /i "%recreate%"=="y" (
        echo Stopping and removing existing container...
        docker stop dating-mariadb 2>nul
        docker rm dating-mariadb 2>nul
    ) else (
        echo Starting existing container...
        docker start dating-mariadb
        pause
        exit /b 0
    )
)

REM Try docker-compose first, then docker compose
docker-compose --version >nul 2>&1
if %errorlevel% == 0 (
    docker-compose up -d mariadb
) else (
    docker compose version >nul 2>&1
    if %errorlevel% == 0 (
        docker compose up -d mariadb
    ) else (
        echo Error: docker-compose not found. Using docker run instead...
        docker run -d ^
            --name dating-mariadb ^
            -e MYSQL_ROOT_PASSWORD=root ^
            -e MYSQL_DATABASE=datingdb ^
            -e MYSQL_USER=datinguser ^
            -e MYSQL_PASSWORD=datingpass ^
            -p 3306:3306 ^
            -v mariadb_data:/var/lib/mysql ^
            mariadb:latest
    )
)

echo Waiting for MariaDB to be ready...
timeout /t 10 /nobreak >nul

echo.
echo MariaDB is ready!
echo.
echo Connection details:
echo   Host: localhost
echo   Port: 3306
echo   Database: datingdb
echo   Username: root
echo   Password: root
echo.
echo To view logs: docker logs dating-mariadb
echo To stop: docker stop dating-mariadb
echo To start: docker start dating-mariadb
echo.
pause

