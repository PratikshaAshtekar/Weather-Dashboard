# Weather Dashboard - JPA Entities & Repositories Setup Guide

## ✅ Completed Setup

### 1. **Lombok Integration**
- ✅ Added Lombok dependency to `pom.xml`
- ✅ All entities now use `@Data`, `@NoArgsConstructor`, `@AllArgsConstructor`
- ✅ Manual getters/setters removed (handled by Lombok)

### 2. **JPA Entities Created**

#### **User.java**
```java
@Entity
@Table(name = "users")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class User {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @NotBlank
    @Column(unique = true)
    private String username;
    
    @Email
    @NotBlank
    @Column(unique = true)
    private String email;
    
    @NotBlank
    private String password;
    
    @OneToMany(mappedBy = "user", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    private List<Location> locations;
    
    @OneToMany(mappedBy = "user", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    private List<Alert> alerts;
}
```

#### **Location.java**
```java
@Entity
@Table(name = "locations")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Location {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id")
    private User user;
    
    @NotBlank
    private String name;
    
    @NotNull
    private Double latitude;
    
    @NotNull
    private Double longitude;
    
    @OneToMany(mappedBy = "location", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    private List<WeatherHistory> weatherHistories;
}
```

#### **WeatherHistory.java**
```java
@Entity
@Table(name = "weather_history")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class WeatherHistory {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "location_id")
    private Location location;
    
    @Column(name = "date")
    private LocalDateTime date;
    
    @NotNull
    private Double temperature;
    
    @NotNull
    private Double humidity;
    
    @NotNull
    private Double pressure;
}
```

#### **Alert.java**
```java
@Entity
@Table(name = "alerts")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Alert {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id")
    private User user;
    
    @NotBlank
    private String type;
    
    @NotNull
    private Double threshold;
    
    @NotNull
    private Boolean active;
}
```

### 3. **JPA Repositories Created**

#### **UserRepository.java**
```java
@Repository
public interface UserRepository extends JpaRepository<User, Long> {
    Optional<User> findByUsername(String username);
    Optional<User> findByEmail(String email);
    boolean existsByUsername(String username);
    boolean existsByEmail(String email);
}
```

#### **LocationRepository.java**
```java
@Repository
public interface LocationRepository extends JpaRepository<Location, Long> {
    List<Location> findByUserId(Long userId);
    List<Location> findByNameContainingIgnoreCase(String name);
}
```

#### **WeatherHistoryRepository.java**
```java
@Repository
public interface WeatherHistoryRepository extends JpaRepository<WeatherHistory, Long> {
    List<WeatherHistory> findByLocationIdOrderByDateDesc(Long locationId);
    
    @Query("SELECT wh FROM WeatherHistory wh WHERE wh.location.id = :locationId AND wh.date BETWEEN :startDate AND :endDate ORDER BY wh.date DESC")
    List<WeatherHistory> findByLocationIdAndDateRange(@Param("locationId") Long locationId, 
                                                      @Param("startDate") LocalDateTime startDate, 
                                                      @Param("endDate") LocalDateTime endDate);
    
    @Query("SELECT wh FROM WeatherHistory wh WHERE wh.location.id = :locationId AND wh.date >= :since ORDER BY wh.date DESC")
    List<WeatherHistory> findByLocationIdAndDateAfter(@Param("locationId") Long locationId, 
                                                      @Param("since") LocalDateTime since);
}
```

#### **AlertRepository.java**
```java
@Repository
public interface AlertRepository extends JpaRepository<Alert, Long> {
    List<Alert> findByUserId(Long userId);
    List<Alert> findByUserIdAndActiveTrue(Long userId);
    List<Alert> findByActiveTrue();
}
```

## 🚀 Running the Application

### 1. **Start MySQL Database**
```bash
# Ensure MySQL is running on localhost:3306
mysql -u root -p
CREATE DATABASE weather_db;
```

### 2. **Update Database Credentials**
Edit `src/main/resources/application.properties`:
```properties
spring.datasource.url=jdbc:mysql://localhost:3306/weather_db
spring.datasource.username=root
spring.datasource.password=YOUR_PASSWORD
```

### 3. **Run Spring Boot Application**
```bash
cd weather-dashboard-backend
mvn spring-boot:run
```

## 🧪 Testing the Setup

### 1. **Basic Connectivity Test**
```bash
curl http://localhost:8080/api/weather/ping
# Expected: "Backend running!"
```

### 2. **Database Operations Test**
```bash
curl http://localhost:8080/api/weather/test-database
# Expected: JSON response with database operation results
```

### 3. **Verify Database Tables**
Connect to MySQL and check:
```sql
USE weather_db;
SHOW TABLES;
-- Should show: users, locations, weather_history, alerts

DESCRIBE users;
DESCRIBE locations;
DESCRIBE weather_history;
DESCRIBE alerts;
```

## 📊 Expected Database Schema

### **users table**
- `id` (BIGINT, PRIMARY KEY, AUTO_INCREMENT)
- `username` (VARCHAR(255), UNIQUE, NOT NULL)
- `email` (VARCHAR(255), UNIQUE, NOT NULL)
- `password` (VARCHAR(255), NOT NULL)

### **locations table**
- `id` (BIGINT, PRIMARY KEY, AUTO_INCREMENT)
- `user_id` (BIGINT, FOREIGN KEY to users.id)
- `name` (VARCHAR(255), NOT NULL)
- `latitude` (DOUBLE, NOT NULL)
- `longitude` (DOUBLE, NOT NULL)

### **weather_history table**
- `id` (BIGINT, PRIMARY KEY, AUTO_INCREMENT)
- `location_id` (BIGINT, FOREIGN KEY to locations.id)
- `date` (DATETIME)
- `temperature` (DOUBLE, NOT NULL)
- `humidity` (DOUBLE, NOT NULL)
- `pressure` (DOUBLE, NOT NULL)

### **alerts table**
- `id` (BIGINT, PRIMARY KEY, AUTO_INCREMENT)
- `user_id` (BIGINT, FOREIGN KEY to users.id)
- `type` (VARCHAR(255), NOT NULL)
- `threshold` (DOUBLE, NOT NULL)
- `active` (BOOLEAN, NOT NULL)

## 🔍 Troubleshooting

### Common Issues:

1. **Lombok not working**:
   - Ensure Lombok dependency is in pom.xml
   - Restart IDE after adding Lombok
   - Check if Lombok plugin is installed in IDE

2. **Database connection issues**:
   - Verify MySQL is running
   - Check credentials in application.properties
   - Ensure database `weather_db` exists

3. **Table creation issues**:
   - Check `spring.jpa.hibernate.ddl-auto=update`
   - Verify MySQL user has CREATE privileges
   - Check application logs for Hibernate errors

4. **Foreign key constraint issues**:
   - Ensure entities are saved in correct order
   - Check cascade settings in relationships
   - Verify foreign key column names match @JoinColumn

## ✅ Success Indicators

- ✅ Application starts without errors
- ✅ Database tables are created automatically
- ✅ `/api/weather/ping` returns "Backend running!"
- ✅ `/api/weather/test-database` returns success JSON
- ✅ All CRUD operations work through repositories
- ✅ Lombok generates getters/setters automatically
