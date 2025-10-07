package com.example.weatherdashboard.controller;

import com.example.weatherdashboard.entity.User;
import com.example.weatherdashboard.entity.Location;
import com.example.weatherdashboard.entity.WeatherHistory;
import com.example.weatherdashboard.entity.Alert;
import com.example.weatherdashboard.repository.UserRepository;
import com.example.weatherdashboard.repository.LocationRepository;
import com.example.weatherdashboard.repository.WeatherHistoryRepository;
import com.example.weatherdashboard.repository.AlertRepository;
import com.example.weatherdashboard.service.WeatherService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/weather")
@CrossOrigin(origins = {"http://localhost:3000", "http://localhost:3001"})
public class WeatherController {
    
    @Autowired
    private UserRepository userRepository;
    
    @Autowired
    private LocationRepository locationRepository;
    
    @Autowired
    private WeatherHistoryRepository weatherHistoryRepository;
    
    @Autowired
    private AlertRepository alertRepository;
    
    @Autowired
    private WeatherService weatherService;
    
    @GetMapping("/ping")
    public String ping() {
        return "Backend running!";
    }
    
    @GetMapping("/users")
    public List<User> getAllUsers() {
        return userRepository.findAll();
    }
    
    @GetMapping("/current")
    public ResponseEntity<Map<String, Object>> getCurrentWeather(
            @RequestParam double lat, 
            @RequestParam double lon) {
        try {
            // Return mock weather data for development
            Map<String, Object> weatherData = generateMockCurrentWeather(lat, lon);
            return ResponseEntity.ok(weatherData);
            
        } catch (Exception e) {
            Map<String, Object> errorResponse = new HashMap<>();
            errorResponse.put("error", "Failed to fetch weather data: " + e.getMessage());
            return ResponseEntity.badRequest().body(errorResponse);
        }
    }
    
    private Map<String, Object> generateMockCurrentWeather(double lat, double lon) {
        Map<String, Object> weatherData = new HashMap<>();
        
        // Generate mock data based on coordinates
        String[] conditions = {"Sunny", "Partly Cloudy", "Cloudy", "Rainy", "Thunderstorm"};
        String condition = conditions[(int)(Math.random() * conditions.length)];
        
        // Temperature varies by latitude (colder at higher latitudes)
        double baseTemp = 25 - (Math.abs(lat) * 0.3);
        double temperature = baseTemp + (Math.random() * 10 - 5); // ±5°C variation
        
        weatherData.put("location", getLocationName(lat, lon));
        weatherData.put("temperature", Math.round(temperature * 10.0) / 10.0);
        weatherData.put("feelsLike", Math.round((temperature + (Math.random() * 4 - 2)) * 10.0) / 10.0);
        weatherData.put("humidity", 40 + (int)(Math.random() * 40)); // 40-80%
        weatherData.put("pressure", 1000 + (int)(Math.random() * 50)); // 1000-1050 hPa
        weatherData.put("description", condition);
        weatherData.put("main", condition.split(" ")[0]);
        weatherData.put("windSpeed", 5 + (int)(Math.random() * 15)); // 5-20 km/h
        weatherData.put("windDirection", (int)(Math.random() * 360));
        weatherData.put("visibility", 5 + (int)(Math.random() * 10)); // 5-15 km
        weatherData.put("uvIndex", (int)(Math.random() * 11)); // 0-10
        
        return weatherData;
    }
    
    private String getLocationName(double lat, double lon) {
        // Simple location name mapping based on coordinates
        if (Math.abs(lat - 19.0760) < 1 && Math.abs(lon - 72.8777) < 1) return "Mumbai";
        if (Math.abs(lat - 40.7128) < 1 && Math.abs(lon - (-74.0060)) < 1) return "New York";
        if (Math.abs(lat - 51.5074) < 1 && Math.abs(lon - (-0.1278)) < 1) return "London";
        if (Math.abs(lat - 35.6762) < 1 && Math.abs(lon - 139.6503) < 1) return "Tokyo";
        return String.format("Location (%.2f, %.2f)", lat, lon);
    }
    
    @GetMapping("/forecast")
    public ResponseEntity<Map<String, Object>> getForecast(
            @RequestParam double lat, 
            @RequestParam double lon) {
        try {
            // For now, return mock forecast data
            // In a real implementation, you would call a weather API service
            Map<String, Object> forecastData = new HashMap<>();
            forecastData.put("location", Map.of("lat", lat, "lon", lon));
            forecastData.put("forecast", generateMockForecastData());
            
            return ResponseEntity.ok(forecastData);
            
        } catch (Exception e) {
            Map<String, Object> errorResponse = new HashMap<>();
            errorResponse.put("error", "Failed to fetch forecast data: " + e.getMessage());
            return ResponseEntity.badRequest().body(errorResponse);
        }
    }
    
    private List<Map<String, Object>> generateMockForecastData() {
        // Generate 7 days of mock forecast data
        List<Map<String, Object>> forecast = new java.util.ArrayList<>();
        String[] days = {"Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"};
        String[] conditions = {"Sunny", "Partly Cloudy", "Cloudy", "Rainy", "Thunderstorm"};
        
        for (int i = 0; i < 7; i++) {
            Map<String, Object> day = new HashMap<>();
            day.put("date", days[i]);
            day.put("temperature", 20 + (int)(Math.random() * 15)); // 20-35°C
            day.put("humidity", 40 + (int)(Math.random() * 40)); // 40-80%
            day.put("condition", conditions[(int)(Math.random() * conditions.length)]);
            day.put("windSpeed", 5 + (int)(Math.random() * 15)); // 5-20 km/h
            day.put("pressure", 1000 + (int)(Math.random() * 50)); // 1000-1050 hPa
            forecast.add(day);
        }
        
        return forecast;
    }
    
    /**
     * Find existing location or create new one
     */
    private Location findOrCreateLocation(double latitude, double longitude) {
        // Try to find existing location with same coordinates
        List<Location> existingLocations = locationRepository.findAll();
        for (Location location : existingLocations) {
            if (Math.abs(location.getLatitude() - latitude) < 0.0001 && 
                Math.abs(location.getLongitude() - longitude) < 0.0001) {
                return location;
            }
        }
        
        // Create new location if not found
        Location newLocation = new Location();
        newLocation.setName("Location " + latitude + ", " + longitude);
        newLocation.setLatitude(latitude);
        newLocation.setLongitude(longitude);
        
        // For demo purposes, associate with first user or create a default user
        List<User> users = userRepository.findAll();
        if (!users.isEmpty()) {
            newLocation.setUser(users.get(0));
        } else {
            // Create a default user if none exists
            User defaultUser = new User();
            defaultUser.setUsername("defaultuser");
            defaultUser.setEmail("default@example.com");
            defaultUser.setPassword("password");
            defaultUser = userRepository.save(defaultUser);
            newLocation.setUser(defaultUser);
        }
        
        return locationRepository.save(newLocation);
    }
    
    @GetMapping("/test-database")
    public Map<String, Object> testDatabase() {
        Map<String, Object> result = new HashMap<>();
        
        try {
            // Test User creation
            User user = new User();
            user.setUsername("testuser");
            user.setEmail("test@example.com");
            user.setPassword("password123");
            user = userRepository.save(user);
            result.put("userCreated", true);
            result.put("userId", user.getId());
            
            // Test Location creation
            Location location = new Location();
            location.setUser(user);
            location.setName("Test City");
            location.setLatitude(40.7128);
            location.setLongitude(-74.0060);
            location = locationRepository.save(location);
            result.put("locationCreated", true);
            result.put("locationId", location.getId());
            
            // Test WeatherHistory creation
            WeatherHistory weatherHistory = new WeatherHistory();
            weatherHistory.setLocation(location);
            weatherHistory.setDate(LocalDateTime.now());
            weatherHistory.setTemperature(22.5);
            weatherHistory.setHumidity(65.0);
            weatherHistory.setPressure(1013.25);
            weatherHistory = weatherHistoryRepository.save(weatherHistory);
            result.put("weatherHistoryCreated", true);
            result.put("weatherHistoryId", weatherHistory.getId());
            
            // Test Alert creation
            Alert alert = new Alert();
            alert.setUser(user);
            alert.setType("temperature");
            alert.setThreshold(30.0);
            alert.setIsActive(true);
            alert = alertRepository.save(alert);
            result.put("alertCreated", true);
            result.put("alertId", alert.getId());
            
            result.put("status", "success");
            result.put("message", "All database operations completed successfully!");
            
        } catch (Exception e) {
            result.put("status", "error");
            result.put("message", "Database test failed: " + e.getMessage());
        }
        
        return result;
    }
}
