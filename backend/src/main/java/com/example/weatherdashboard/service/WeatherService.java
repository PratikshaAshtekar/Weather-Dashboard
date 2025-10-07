package com.example.weatherdashboard.service;

import com.example.weatherdashboard.entity.Location;
import com.example.weatherdashboard.entity.WeatherHistory;
import com.example.weatherdashboard.repository.LocationRepository;
import com.example.weatherdashboard.repository.WeatherHistoryRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;
import org.springframework.web.client.HttpClientErrorException;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.Map;
import java.util.Optional;

@Service
public class WeatherService {
    
    @Autowired
    private LocationRepository locationRepository;
    
    @Autowired
    private WeatherHistoryRepository weatherHistoryRepository;
    
    @Autowired
    private RestTemplate restTemplate;
    
    @Value("${openweather.api.key}")
    private String apiKey;
    
    @Value("${openweather.api.url}")
    private String apiUrl;
    
    /**
     * Fetch current weather data from OpenWeatherMap API
     */
    public Map<String, Object> getCurrentWeather(double latitude, double longitude) {
        try {
            String url = String.format("%s?lat=%.4f&lon=%.4f&appid=%s&units=metric", 
                                     apiUrl, latitude, longitude, apiKey);
            
            Map<String, Object> response = restTemplate.getForObject(url, Map.class);
            
            if (response == null) {
                throw new RuntimeException("No response from weather API");
            }
            
            return response;
        } catch (HttpClientErrorException e) {
            throw new RuntimeException("Failed to fetch weather data: " + e.getMessage());
        } catch (Exception e) {
            throw new RuntimeException("Weather API error: " + e.getMessage());
        }
    }
    
    /**
     * Save weather data for a given location
     */
    public WeatherHistory saveWeatherData(Location location) {
        try {
            // Fetch current weather data
            Map<String, Object> weatherData = getCurrentWeather(location.getLatitude(), location.getLongitude());
            
            // Parse the response
            Map<String, Object> main = (Map<String, Object>) weatherData.get("main");
            java.util.List<Map<String, Object>> weather = (java.util.List<Map<String, Object>>) weatherData.get("weather");
            
            if (main == null) {
                throw new RuntimeException("Invalid weather data received from API");
            }
            
            // Create WeatherHistory object
            WeatherHistory weatherHistory = new WeatherHistory();
            weatherHistory.setLocation(location);
            weatherHistory.setDate(LocalDateTime.now());
            weatherHistory.setTemperature((Double) main.get("temp"));
            weatherHistory.setHumidity((Double) main.get("humidity"));
            weatherHistory.setPressure((Double) main.get("pressure"));
            
            // Save to database
            return weatherHistoryRepository.save(weatherHistory);
            
        } catch (Exception e) {
            throw new RuntimeException("Failed to save weather data: " + e.getMessage());
        }
    }
    
    /**
     * Get formatted weather data for frontend
     */
    public Map<String, Object> getFormattedWeatherData(double latitude, double longitude) {
        try {
            Map<String, Object> weatherData = getCurrentWeather(latitude, longitude);
            
            // Extract and format the data
            Map<String, Object> main = (Map<String, Object>) weatherData.get("main");
            java.util.List<Map<String, Object>> weather = (java.util.List<Map<String, Object>>) weatherData.get("weather");
            Map<String, Object> wind = (Map<String, Object>) weatherData.get("wind");
            
            Map<String, Object> formattedData = new HashMap<>();
            formattedData.put("location", weatherData.get("name"));
            formattedData.put("country", weatherData.get("sys"));
            
            if (main != null) {
                formattedData.put("temperature", main.get("temp"));
                formattedData.put("feelsLike", main.get("feels_like"));
                formattedData.put("humidity", main.get("humidity"));
                formattedData.put("pressure", main.get("pressure"));
                formattedData.put("tempMin", main.get("temp_min"));
                formattedData.put("tempMax", main.get("temp_max"));
            }
            
            if (weather != null && !weather.isEmpty()) {
                Map<String, Object> weatherInfo = weather.get(0);
                formattedData.put("description", weatherInfo.get("description"));
                formattedData.put("icon", weatherInfo.get("icon"));
                formattedData.put("main", weatherInfo.get("main"));
            }
            
            if (wind != null) {
                formattedData.put("windSpeed", wind.get("speed"));
                formattedData.put("windDirection", wind.get("deg"));
            }
            
            formattedData.put("timestamp", LocalDateTime.now());
            
            return formattedData;
            
        } catch (Exception e) {
            throw new RuntimeException("Failed to format weather data: " + e.getMessage());
        }
    }
}