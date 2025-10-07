-- MySQL Database Setup Script for Weather Dashboard
-- Run this script in your MySQL database

-- Create the database
CREATE DATABASE IF NOT EXISTS weather_db;

-- Use the database
USE weather_db;

-- The tables will be automatically created by Hibernate/JPA
-- when you run the Spring Boot application with:
-- spring.jpa.hibernate.ddl-auto=update

-- Optional: Insert sample data after tables are created
-- (Run these after starting the Spring Boot application)

-- Sample Users
INSERT INTO users (username, email, password) VALUES 
('admin', 'admin@example.com', 'password123'),
('user1', 'user1@example.com', 'password123');

-- Sample Locations
INSERT INTO locations (user_id, name, latitude, longitude) VALUES 
(1, 'New York', 40.7128, -74.0060),
(1, 'London', 51.5074, -0.1278),
(1, 'Tokyo', 35.6762, 139.6503);

-- Sample Weather History
INSERT INTO weather_history (location_id, date, temperature, humidity, pressure) VALUES 
(1, NOW(), 22.5, 65.0, 1013.25),
(1, DATE_SUB(NOW(), INTERVAL 1 DAY), 20.3, 70.0, 1012.50),
(2, NOW(), 15.8, 80.0, 1015.75);

-- Sample Alerts
INSERT INTO alerts (user_id, type, threshold, active) VALUES 
(1, 'temperature_above', 30.0, true),
(1, 'humidity_below', 30.0, true),
(1, 'pressure_above', 1020.0, false);
