# Weather Dashboard Backend

A Spring Boot REST API for weather data management with historical tracking and alerting capabilities.

## Features

- Current weather data from OpenWeatherMap API
- 7-day weather forecast
- Historical weather data storage and retrieval
- Weather alerts with scheduled checking
- User and location management
- CORS configuration for React frontend
- MySQL database integration

## Prerequisites

- Java 17+
- Maven 3.6+
- MySQL 8.0+
- OpenWeatherMap API key

## Database Setup

1. **Install and start MySQL**:
   - Ensure MySQL is running on localhost:3306
   - Create a database named `weather_db`
   - Note your MySQL username and password

2. **Run the database setup script**:
   ```sql
   -- Create database
   CREATE DATABASE weather_db;
   USE weather_db;
   ```

3. **Update application.properties** with your MySQL credentials:
   ```properties
   spring.datasource.url=jdbc:mysql://localhost:3306/weather_db
   spring.datasource.username=YOUR_USERNAME
   spring.datasource.password=YOUR_PASSWORD
   ```

## Setup

1. Clone the repository
2. Get an API key from [OpenWeatherMap](https://openweathermap.org/api)
3. Update `src/main/resources/application.properties` with your MySQL credentials and API key
4. Run the application:
   ```bash
   mvn spring-boot:run
   ```

## Database Schema

The application will automatically create the following tables:
- `users` - User accounts
- `locations` - User locations with coordinates
- `weather_history` - Historical weather data
- `alerts` - Weather alerts and notifications

## API Endpoints

### Test Endpoint
- `GET /api/weather/ping` - Test endpoint that returns "Backend running!"

### Weather
- `GET /api/weather/current/{locationId}` - Get current weather for location
- `GET /api/weather/current?latitude={lat}&longitude={lon}` - Get current weather by coordinates
- `GET /api/weather/forecast/{locationId}` - Get 7-day forecast for location
- `GET /api/weather/forecast?latitude={lat}&longitude={lon}` - Get 7-day forecast by coordinates

### History
- `GET /api/history/{locationId}` - Get weather history for location
- `GET /api/history/{locationId}/recent/{days}` - Get recent weather history
- `GET /api/history/{locationId}/statistics/{days}` - Get weather statistics
- `GET /api/history/{locationId}/trend/temperature/{days}` - Get temperature trend
- `GET /api/history/{locationId}/trend/humidity/{days}` - Get humidity trend

### Alerts
- `GET /api/alerts/user/{userId}` - Get user alerts
- `GET /api/alerts/user/{userId}/active` - Get active alerts
- `POST /api/alerts` - Create new alert
- `PUT /api/alerts/{alertId}` - Update alert
- `DELETE /api/alerts/{alertId}` - Delete alert

## Database

The application uses H2 in-memory database for development. Access the H2 console at:
http://localhost:8080/h2-console

## CORS

Configured to allow requests from React frontend running on http://localhost:3000
