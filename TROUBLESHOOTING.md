# Weather Dashboard - Troubleshooting Guide

## Quick Start

### Option 1: Use the Startup Script
```bash
# Run this from the project root directory
start-weather-dashboard.bat
```

### Option 2: Manual Startup

#### Backend (Spring Boot)
```bash
cd backend
mvn clean spring-boot:run
```

#### Frontend (React)
```bash
cd frontend
npm install
npm start
```

## Common Issues and Solutions

### 1. Backend Won't Start

#### Issue: MySQL Connection Error
**Solution**: The application now uses H2 database by default (no setup required)
- H2 Console: http://localhost:8080/h2-console
- JDBC URL: `jdbc:h2:mem:weatherdb`
- Username: `sa`
- Password: (empty)

#### Issue: Maven Dependencies
**Solution**: Clean and rebuild
```bash
cd backend
mvn clean install
mvn spring-boot:run
```

#### Issue: Java Version
**Solution**: Ensure Java 21 is installed
```bash
java -version
```

### 2. Frontend Won't Start

#### Issue: Node Modules Missing
**Solution**: Install dependencies
```bash
cd frontend
npm install
npm start
```

#### Issue: Port 3000 Already in Use
**Solution**: Kill the process or use different port
```bash
# Kill process on port 3000
netstat -ano | findstr :3000
taskkill /PID <PID_NUMBER> /F

# Or use different port
set PORT=3001 && npm start
```

### 3. Database Issues

#### H2 Database (Default - No Setup Required)
- **URL**: http://localhost:8080/h2-console
- **JDBC URL**: `jdbc:h2:mem:weatherdb`
- **Username**: `sa`
- **Password**: (leave empty)

#### MySQL Database (Optional)
If you want to use MySQL instead of H2:

1. Update `backend/src/main/resources/application.properties`:
```properties
# Comment out H2 configuration and uncomment MySQL
# spring.datasource.url=jdbc:h2:mem:weatherdb
# spring.datasource.driver-class-name=org.h2.Driver

spring.datasource.url=jdbc:mysql://localhost:3306/weather_db
spring.datasource.username=root
spring.datasource.password=your_password
spring.datasource.driver-class-name=com.mysql.cj.jdbc.Driver
spring.jpa.database-platform=org.hibernate.dialect.MySQLDialect
```

2. Create MySQL database:
```sql
CREATE DATABASE weather_db;
```

### 4. API Configuration

#### OpenWeatherMap API Key
1. Get a free API key from: https://openweathermap.org/api
2. Update `backend/src/main/resources/application.properties`:
```properties
openweather.api.key=your_actual_api_key_here
```

### 5. CORS Issues

If you get CORS errors, ensure the backend allows the frontend origin:
```properties
spring.web.cors.allowed-origins=http://localhost:3000
```

## Access Points

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:8080
- **H2 Console**: http://localhost:8080/h2-console
- **API Documentation**: http://localhost:8080/swagger-ui.html (if Swagger is enabled)

## Port Configuration

- **Backend**: 8080 (configurable in application.properties)
- **Frontend**: 3000 (configurable with PORT environment variable)

## Logs and Debugging

### Backend Logs
- Check the console output where you ran `mvn spring-boot:run`
- Logs are configured in `application.properties`

### Frontend Logs
- Check the console output where you ran `npm start`
- Check browser developer tools (F12)

## Performance Tips

1. **Backend**: Use H2 for development, MySQL for production
2. **Frontend**: Use `npm start` for development, `npm run build` for production
3. **Database**: H2 is in-memory, so data is lost on restart (good for testing)

## Support

If you encounter issues not covered here:
1. Check the console output for error messages
2. Verify all dependencies are installed
3. Ensure ports 3000 and 8080 are available
4. Check Java and Node.js versions
