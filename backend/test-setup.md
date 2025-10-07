# Weather Dashboard Backend - Setup Test

## Step-by-Step Setup Verification

### 1. Database Setup
```sql
-- Connect to MySQL and run:
CREATE DATABASE weather_db;
USE weather_db;
SHOW TABLES; -- Should be empty initially
```

### 2. Update Configuration
Edit `src/main/resources/application.properties`:
```properties
# Update these values with your MySQL credentials
spring.datasource.url=jdbc:mysql://localhost:3306/weather_db
spring.datasource.username=YOUR_USERNAME
spring.datasource.password=YOUR_PASSWORD
```

### 3. Run the Application
```bash
cd weather-dashboard-backend
mvn spring-boot:run
```

### 4. Verify Database Tables
After the application starts, check your MySQL database:
```sql
USE weather_db;
SHOW TABLES;
-- Should show: alerts, locations, users, weather_history
```

### 5. Test the API Endpoint
```bash
curl http://localhost:8080/api/weather/ping
# Expected response: "Backend running!"
```

### 6. Check Application Logs
Look for these messages in the console:
- "Started WeatherDashboardApplication"
- "HikariPool-1 - Starting..."
- "HikariPool-1 - Start completed"

## Troubleshooting

### Common Issues:

1. **MySQL Connection Error**:
   - Verify MySQL is running: `mysql -u root -p`
   - Check credentials in application.properties
   - Ensure database `weather_db` exists

2. **Port Already in Use**:
   - Change server.port in application.properties
   - Or stop other services on port 8080

3. **Table Creation Issues**:
   - Check MySQL user permissions
   - Verify hibernate.ddl-auto=update is set
   - Check application logs for errors

### Expected Database Schema:
```sql
-- Users table
CREATE TABLE users (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(255) UNIQUE NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL
);

-- Locations table  
CREATE TABLE locations (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT,
    name VARCHAR(255) NOT NULL,
    latitude DOUBLE NOT NULL,
    longitude DOUBLE NOT NULL,
    FOREIGN KEY (user_id) REFERENCES users(id)
);

-- Weather History table
CREATE TABLE weather_history (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    location_id BIGINT,
    date DATETIME,
    temperature DOUBLE NOT NULL,
    humidity DOUBLE NOT NULL,
    pressure DOUBLE NOT NULL,
    FOREIGN KEY (location_id) REFERENCES locations(id)
);

-- Alerts table
CREATE TABLE alerts (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT,
    type VARCHAR(255) NOT NULL,
    threshold DOUBLE NOT NULL,
    active BOOLEAN NOT NULL,
    FOREIGN KEY (user_id) REFERENCES users(id)
);
```
