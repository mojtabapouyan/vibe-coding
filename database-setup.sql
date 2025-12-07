-- MariaDB Database Setup Script for Dating Application
-- Run this script to create the database and user

-- Create database
CREATE DATABASE IF NOT EXISTS datingdb CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- Create user (optional - adjust username and password as needed)
-- CREATE USER IF NOT EXISTS 'datinguser'@'localhost' IDENTIFIED BY 'datingpass';
-- GRANT ALL PRIVILEGES ON datingdb.* TO 'datinguser'@'localhost';
-- FLUSH PRIVILEGES;

-- Use the database
USE datingdb;

-- Note: Tables will be created automatically by Hibernate/JPA
-- The User table will be created with the following structure:
-- - id (BIGINT, PRIMARY KEY, AUTO_INCREMENT)
-- - name (VARCHAR(50), NOT NULL)
-- - email (VARCHAR(255), NOT NULL, UNIQUE)
-- - age (INTEGER, NOT NULL)
-- - bio (VARCHAR(500))
-- - created_at (TIMESTAMP)
-- - updated_at (TIMESTAMP)

