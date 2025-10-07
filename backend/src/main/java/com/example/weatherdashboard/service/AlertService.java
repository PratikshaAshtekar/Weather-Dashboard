package com.example.weatherdashboard.service;

import com.example.weatherdashboard.entity.Alert;
import com.example.weatherdashboard.entity.Location;
import com.example.weatherdashboard.repository.AlertRepository;
import com.example.weatherdashboard.repository.LocationRepository;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;

@Service
public class AlertService {
    
    private final AlertRepository alertRepository;
    private final LocationRepository locationRepository;
    private final WeatherService weatherService;
    
    public AlertService(AlertRepository alertRepository, LocationRepository locationRepository, WeatherService weatherService) {
        this.alertRepository = alertRepository;
        this.locationRepository = locationRepository;
        this.weatherService = weatherService;
    }
    
    public List<Alert> getUserAlerts(Long userId) {
        return alertRepository.findByUserId(userId);
    }
    
    public List<Alert> getActiveAlerts(Long userId) {
        return alertRepository.findByUserIdAndIsActiveTrue(userId);
    }
    
    public Alert createAlert(Alert alert) {
        return alertRepository.save(alert);
    }
    
    public Alert updateAlert(Long alertId, Alert alertDetails) {
        Alert alert = alertRepository.findById(alertId)
            .orElseThrow(() -> new RuntimeException("Alert not found"));
        
        alert.setName(alertDetails.getName());
        alert.setCondition(alertDetails.getCondition());
        alert.setThreshold(alertDetails.getThreshold());
        alert.setIsActive(alertDetails.getIsActive());
        
        return alertRepository.save(alert);
    }
    
    public void deleteAlert(Long alertId) {
        alertRepository.deleteById(alertId);
    }
    
    @Scheduled(fixedRate = 300000) // Run every 5 minutes
    public void checkAlerts() {
        List<Alert> activeAlerts = alertRepository.findAll().stream()
            .filter(Alert::getIsActive)
            .toList();
        
        for (Alert alert : activeAlerts) {
            try {
                checkAlert(alert);
            } catch (Exception e) {
                System.err.println("Error checking alert " + alert.getId() + ": " + e.getMessage());
            }
        }
    }
    
    private void checkAlert(Alert alert) {
        Location location = alert.getLocation();
        if (location == null) return;
        
        try {
            Map<String, Object> weatherData = weatherService.getCurrentWeather(location.getLatitude(), location.getLongitude());
            Map<String, Object> main = (Map<String, Object>) weatherData.get("main");
            
            if (main == null) return;
            
            Double currentValue = getCurrentValue(alert.getCondition(), main);
            if (currentValue == null) return;
            
            boolean triggered = evaluateCondition(alert.getCondition(), currentValue, alert.getThreshold());
            
            if (triggered) {
                alert.setLastTriggered(LocalDateTime.now());
                alertRepository.save(alert);
                
                // Here you would typically send a notification
                // For now, we'll just log it
                System.out.println("Alert triggered: " + alert.getName() + 
                                 " - " + alert.getCondition() + " " + currentValue + 
                                 " (threshold: " + alert.getThreshold() + ")");
            }
        } catch (Exception e) {
            System.err.println("Error checking alert for location " + location.getId() + ": " + e.getMessage());
        }
    }
    
    private Double getCurrentValue(String condition, Map<String, Object> main) {
        return switch (condition.toLowerCase()) {
            case "temperature_above", "temperature_below" -> (Double) main.get("temp");
            case "humidity_above", "humidity_below" -> (Double) main.get("humidity");
            case "pressure_above", "pressure_below" -> (Double) main.get("pressure");
            default -> null;
        };
    }
    
    private boolean evaluateCondition(String condition, Double currentValue, Double threshold) {
        return switch (condition.toLowerCase()) {
            case "temperature_above", "humidity_above", "pressure_above" -> currentValue > threshold;
            case "temperature_below", "humidity_below", "pressure_below" -> currentValue < threshold;
            default -> false;
        };
    }
}
