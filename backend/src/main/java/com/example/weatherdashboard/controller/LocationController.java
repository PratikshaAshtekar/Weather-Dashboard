package com.example.weatherdashboard.controller;

import com.example.weatherdashboard.entity.Location;
import com.example.weatherdashboard.entity.WeatherHistory;
import com.example.weatherdashboard.repository.LocationRepository;
import com.example.weatherdashboard.repository.WeatherHistoryRepository;
import com.example.weatherdashboard.service.WeatherService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/locations")
@CrossOrigin(origins = {"http://localhost:3000", "http://localhost:3001"})
public class LocationController {

    @Autowired
    private LocationRepository locationRepository;

    @Autowired
    private WeatherHistoryRepository weatherHistoryRepository;

    @Autowired
    private WeatherService weatherService;

    /**
     * Get all locations with their latest weather data
     */
    @GetMapping
    public ResponseEntity<List<Map<String, Object>>> getAllLocationsWithWeather() {
        try {
            List<Location> locations = locationRepository.findAll();
            List<Map<String, Object>> locationsWithWeather = new ArrayList<>();

            for (Location location : locations) {
                Map<String, Object> locationData = new HashMap<>();
                locationData.put("id", location.getId());
                locationData.put("name", location.getName());
                locationData.put("latitude", location.getLatitude());
                locationData.put("longitude", location.getLongitude());

                // Get latest weather data for this location
                List<WeatherHistory> weatherHistory = weatherHistoryRepository
                    .findByLocationIdOrderByDateDesc(location.getId());

                if (!weatherHistory.isEmpty()) {
                    WeatherHistory latestWeather = weatherHistory.get(0);
                    locationData.put("temperature", latestWeather.getTemperature());
                    locationData.put("humidity", latestWeather.getHumidity());
                    locationData.put("pressure", latestWeather.getPressure());
                    locationData.put("lastUpdated", latestWeather.getDate());
                } else {
                    // If no weather history, fetch current weather
                    try {
                        Map<String, Object> currentWeather = weatherService.getFormattedWeatherData(
                            location.getLatitude(), location.getLongitude());
                        
                        locationData.put("temperature", currentWeather.get("temperature"));
                        locationData.put("humidity", currentWeather.get("humidity"));
                        locationData.put("pressure", currentWeather.get("pressure"));
                        locationData.put("description", currentWeather.get("description"));
                        locationData.put("lastUpdated", LocalDateTime.now());
                    } catch (Exception e) {
                        // If weather fetch fails, set default values
                        locationData.put("temperature", 0.0);
                        locationData.put("humidity", 0.0);
                        locationData.put("pressure", 0.0);
                        locationData.put("description", "No data available");
                        locationData.put("lastUpdated", LocalDateTime.now());
                    }
                }

                locationsWithWeather.add(locationData);
            }

            return ResponseEntity.ok(locationsWithWeather);

        } catch (Exception e) {
            Map<String, Object> errorResponse = new HashMap<>();
            errorResponse.put("error", "Failed to fetch locations: " + e.getMessage());
            return ResponseEntity.badRequest().body(List.of(errorResponse));
        }
    }

    /**
     * Get a specific location by ID with weather data
     */
    @GetMapping("/{id}")
    public ResponseEntity<Map<String, Object>> getLocationById(@PathVariable Long id) {
        try {
            Optional<Location> locationOpt = locationRepository.findById(id);
            if (locationOpt.isEmpty()) {
                return ResponseEntity.notFound().build();
            }

            Location location = locationOpt.get();
            Map<String, Object> locationData = new HashMap<>();
            locationData.put("id", location.getId());
            locationData.put("name", location.getName());
            locationData.put("latitude", location.getLatitude());
            locationData.put("longitude", location.getLongitude());

            // Get latest weather data
            List<WeatherHistory> weatherHistory = weatherHistoryRepository
                .findByLocationIdOrderByDateDesc(location.getId());

            if (!weatherHistory.isEmpty()) {
                WeatherHistory latestWeather = weatherHistory.get(0);
                locationData.put("temperature", latestWeather.getTemperature());
                locationData.put("humidity", latestWeather.getHumidity());
                locationData.put("pressure", latestWeather.getPressure());
                locationData.put("lastUpdated", latestWeather.getDate());
            }

            return ResponseEntity.ok(locationData);

        } catch (Exception e) {
            Map<String, Object> errorResponse = new HashMap<>();
            errorResponse.put("error", "Failed to fetch location: " + e.getMessage());
            return ResponseEntity.badRequest().body(errorResponse);
        }
    }

    /**
     * Add a new location
     */
    @PostMapping
    public ResponseEntity<Map<String, Object>> addLocation(@RequestBody Map<String, Object> locationData) {
        try {
            String name = (String) locationData.get("name");
            Double latitude = Double.valueOf(locationData.get("latitude").toString());
            Double longitude = Double.valueOf(locationData.get("longitude").toString());

            // Validate input
            if (name == null || name.trim().isEmpty()) {
                Map<String, Object> errorResponse = new HashMap<>();
                errorResponse.put("error", "Location name is required");
                return ResponseEntity.badRequest().body(errorResponse);
            }

            if (latitude == null || longitude == null) {
                Map<String, Object> errorResponse = new HashMap<>();
                errorResponse.put("error", "Latitude and longitude are required");
                return ResponseEntity.badRequest().body(errorResponse);
            }

            // Check if location already exists (within 0.001 degrees)
            List<Location> existingLocations = locationRepository.findAll();
            for (Location existing : existingLocations) {
                if (Math.abs(existing.getLatitude() - latitude) < 0.001 &&
                    Math.abs(existing.getLongitude() - longitude) < 0.001) {
                    Map<String, Object> errorResponse = new HashMap<>();
                    errorResponse.put("error", "Location already exists");
                    return ResponseEntity.badRequest().body(errorResponse);
                }
            }

            // Create new location
            Location newLocation = new Location();
            newLocation.setName(name.trim());
            newLocation.setLatitude(latitude);
            newLocation.setLongitude(longitude);

            // For demo purposes, associate with first user or create a default user
            // In a real application, you would get the current user from authentication
            newLocation.setUser(null); // Set to null for now, will be handled by the service

            Location savedLocation = locationRepository.save(newLocation);

            // Fetch and save current weather data for the new location
            try {
                WeatherHistory weatherHistory = weatherService.saveWeatherData(savedLocation);
                
                Map<String, Object> response = new HashMap<>();
                response.put("id", savedLocation.getId());
                response.put("name", savedLocation.getName());
                response.put("latitude", savedLocation.getLatitude());
                response.put("longitude", savedLocation.getLongitude());
                response.put("temperature", weatherHistory.getTemperature());
                response.put("humidity", weatherHistory.getHumidity());
                response.put("pressure", weatherHistory.getPressure());
                response.put("lastUpdated", weatherHistory.getDate());
                response.put("message", "Location added successfully");

                return ResponseEntity.ok(response);
            } catch (Exception e) {
                // Location saved but weather fetch failed
                Map<String, Object> response = new HashMap<>();
                response.put("id", savedLocation.getId());
                response.put("name", savedLocation.getName());
                response.put("latitude", savedLocation.getLatitude());
                response.put("longitude", savedLocation.getLongitude());
                response.put("message", "Location added but weather data unavailable");
                return ResponseEntity.ok(response);
            }

        } catch (Exception e) {
            Map<String, Object> errorResponse = new HashMap<>();
            errorResponse.put("error", "Failed to add location: " + e.getMessage());
            return ResponseEntity.badRequest().body(errorResponse);
        }
    }

    /**
     * Update an existing location
     */
    @PutMapping("/{id}")
    public ResponseEntity<Map<String, Object>> updateLocation(
            @PathVariable Long id, 
            @RequestBody Map<String, Object> locationData) {
        try {
            Optional<Location> locationOpt = locationRepository.findById(id);
            if (locationOpt.isEmpty()) {
                return ResponseEntity.notFound().build();
            }

            Location location = locationOpt.get();
            
            if (locationData.containsKey("name")) {
                location.setName((String) locationData.get("name"));
            }
            if (locationData.containsKey("latitude")) {
                location.setLatitude(Double.valueOf(locationData.get("latitude").toString()));
            }
            if (locationData.containsKey("longitude")) {
                location.setLongitude(Double.valueOf(locationData.get("longitude").toString()));
            }

            Location updatedLocation = locationRepository.save(location);

            Map<String, Object> response = new HashMap<>();
            response.put("id", updatedLocation.getId());
            response.put("name", updatedLocation.getName());
            response.put("latitude", updatedLocation.getLatitude());
            response.put("longitude", updatedLocation.getLongitude());
            response.put("message", "Location updated successfully");

            return ResponseEntity.ok(response);

        } catch (Exception e) {
            Map<String, Object> errorResponse = new HashMap<>();
            errorResponse.put("error", "Failed to update location: " + e.getMessage());
            return ResponseEntity.badRequest().body(errorResponse);
        }
    }

    /**
     * Delete a location
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<Map<String, Object>> deleteLocation(@PathVariable Long id) {
        try {
            Optional<Location> locationOpt = locationRepository.findById(id);
            if (locationOpt.isEmpty()) {
                return ResponseEntity.notFound().build();
            }

            locationRepository.deleteById(id);

            Map<String, Object> response = new HashMap<>();
            response.put("message", "Location deleted successfully");
            response.put("deletedId", id);

            return ResponseEntity.ok(response);

        } catch (Exception e) {
            Map<String, Object> errorResponse = new HashMap<>();
            errorResponse.put("error", "Failed to delete location: " + e.getMessage());
            return ResponseEntity.badRequest().body(errorResponse);
        }
    }

    /**
     * Refresh weather data for a specific location
     */
    @PostMapping("/{id}/refresh-weather")
    public ResponseEntity<Map<String, Object>> refreshWeatherData(@PathVariable Long id) {
        try {
            Optional<Location> locationOpt = locationRepository.findById(id);
            if (locationOpt.isEmpty()) {
                return ResponseEntity.notFound().build();
            }

            Location location = locationOpt.get();
            WeatherHistory weatherHistory = weatherService.saveWeatherData(location);

            Map<String, Object> response = new HashMap<>();
            response.put("id", location.getId());
            response.put("name", location.getName());
            response.put("temperature", weatherHistory.getTemperature());
            response.put("humidity", weatherHistory.getHumidity());
            response.put("pressure", weatherHistory.getPressure());
            response.put("lastUpdated", weatherHistory.getDate());
            response.put("message", "Weather data refreshed successfully");

            return ResponseEntity.ok(response);

        } catch (Exception e) {
            Map<String, Object> errorResponse = new HashMap<>();
            errorResponse.put("error", "Failed to refresh weather data: " + e.getMessage());
            return ResponseEntity.badRequest().body(errorResponse);
        }
    }
}
