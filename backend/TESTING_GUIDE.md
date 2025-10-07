# Weather Dashboard Backend - Testing Guide

## 🎯 Test Controller Endpoints

Your `WeatherController` is now ready with the following endpoints:

### 1. **Basic Connectivity Test**
- **Endpoint**: `GET /api/weather/ping`
- **URL**: http://localhost:8080/api/weather/ping
- **Expected Response**: `"Backend running!"`

### 2. **Database Users Test**
- **Endpoint**: `GET /api/weather/users`
- **URL**: http://localhost:8080/api/weather/users
- **Expected Response**: JSON array of users (empty if no users exist)

### 3. **Comprehensive Database Test**
- **Endpoint**: `GET /api/weather/test-database`
- **URL**: http://localhost:8080/api/weather/test-database
- **Expected Response**: JSON with database operation results

## 🚀 Running the Application

### Step 1: Start MySQL Database
```bash
# Connect to MySQL
mysql -u root -p

# Create database (if not exists)
CREATE DATABASE weather_db;
USE weather_db;
```

### Step 2: Run Spring Boot Application
```bash
cd weather-dashboard-backend
mvn spring-boot:run
```

### Step 3: Verify Application Startup
Look for these messages in the console:
```
Started WeatherDashboardApplication in X.XXX seconds
HikariPool-1 - Starting...
HikariPool-1 - Start completed
```

## 🧪 Testing the Endpoints

### Test 1: Basic Connectivity
```bash
curl http://localhost:8080/api/weather/ping
```
**Expected Output:**
```
Backend running!
```

### Test 2: Database Users (Initially Empty)
```bash
curl http://localhost:8080/api/weather/users
```
**Expected Output:**
```json
[]
```

### Test 3: Comprehensive Database Test
```bash
curl http://localhost:8080/api/weather/test-database
```
**Expected Output:**
```json
{
  "userCreated": true,
  "userId": 1,
  "locationCreated": true,
  "locationId": 1,
  "weatherHistoryCreated": true,
  "weatherHistoryId": 1,
  "alertCreated": true,
  "alertId": 1,
  "status": "success",
  "message": "All database operations completed successfully!"
}
```

### Test 4: Verify Users After Database Test
```bash
curl http://localhost:8080/api/weather/users
```
**Expected Output:**
```json
[
  {
    "id": 1,
    "username": "testuser",
    "email": "test@example.com",
    "password": "password123",
    "locations": [...],
    "alerts": [...]
  }
]
```

## 🔍 Browser Testing

You can also test the endpoints directly in your browser:

1. **Open browser and navigate to:**
   - http://localhost:8080/api/weather/ping
   - http://localhost:8080/api/weather/users
   - http://localhost:8080/api/weather/test-database

2. **Expected Results:**
   - `/ping` → Shows "Backend running!" in browser
   - `/users` → Shows JSON array (empty initially)
   - `/test-database` → Shows JSON with test results

## 📊 Database Verification

### Check Tables Created
Connect to MySQL and verify tables:
```sql
USE weather_db;
SHOW TABLES;
```

**Expected Tables:**
- `users`
- `locations`
- `weather_history`
- `alerts`

### Check Table Structure
```sql
DESCRIBE users;
DESCRIBE locations;
DESCRIBE weather_history;
DESCRIBE alerts;
```

### Check Sample Data (after running test-database)
```sql
SELECT * FROM users;
SELECT * FROM locations;
SELECT * FROM weather_history;
SELECT * FROM alerts;
```

## 🐛 Troubleshooting

### Common Issues and Solutions:

#### 1. **Application Won't Start**
**Error**: `Failed to configure a DataSource`
**Solution**: 
- Verify MySQL is running
- Check database credentials in `application.properties`
- Ensure database `weather_db` exists

#### 2. **Database Connection Failed**
**Error**: `Access denied for user 'root'@'localhost'`
**Solution**:
- Update `application.properties` with correct MySQL password
- Verify MySQL user has proper permissions

#### 3. **Tables Not Created**
**Error**: No tables visible in database
**Solution**:
- Check `spring.jpa.hibernate.ddl-auto=update` in `application.properties`
- Verify MySQL user has CREATE privileges
- Check application logs for Hibernate errors

#### 4. **CORS Issues (if testing from browser)**
**Error**: CORS policy blocks requests
**Solution**:
- Controller already has `@CrossOrigin(origins = "http://localhost:3000")`
- For browser testing, this should work fine

#### 5. **Port Already in Use**
**Error**: `Port 8080 was already in use`
**Solution**:
- Change port in `application.properties`: `server.port=8081`
- Or stop other services using port 8080

## ✅ Success Checklist

- [ ] Spring Boot application starts without errors
- [ ] `/api/weather/ping` returns "Backend running!"
- [ ] `/api/weather/users` returns JSON array (empty initially)
- [ ] `/api/weather/test-database` returns success JSON
- [ ] Database tables are created automatically
- [ ] Sample data is inserted after test-database call
- [ ] `/api/weather/users` returns user data after test-database call

## 🎉 Next Steps

Once all tests pass:
1. Your backend is successfully connected to MySQL
2. JPA entities and repositories are working
3. Database tables are created automatically
4. You can proceed with implementing business logic
5. Frontend integration is ready (CORS configured)

Your Weather Dashboard backend is now fully functional! 🌤️
