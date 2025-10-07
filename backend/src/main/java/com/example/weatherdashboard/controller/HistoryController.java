package com.example.weatherdashboard.controller;

import com.example.weatherdashboard.entity.WeatherHistory;
import com.example.weatherdashboard.service.HistoryService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/history")
@CrossOrigin(origins = {"http://localhost:3000", "http://localhost:3001"})
public class HistoryController {
    
    @Autowired
    private HistoryService historyService;
    
    @GetMapping("/{locationId}")
    public ResponseEntity<List<WeatherHistory>> getWeatherHistory(@PathVariable Long locationId) {
        try {
            List<WeatherHistory> history = historyService.getWeatherHistory(locationId);
            return ResponseEntity.ok(history);
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }
    
    @GetMapping("/{locationId}/range")
    public ResponseEntity<List<WeatherHistory>> getWeatherHistoryByDateRange(
            @PathVariable Long locationId,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime startDate,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime endDate) {
        try {
            List<WeatherHistory> history = historyService.getWeatherHistory(locationId, startDate, endDate);
            return ResponseEntity.ok(history);
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }
    
    @GetMapping("/{locationId}/recent/{days}")
    public ResponseEntity<List<WeatherHistory>> getRecentWeatherHistory(
            @PathVariable Long locationId, 
            @PathVariable int days) {
        try {
            List<WeatherHistory> history = historyService.getRecentWeatherHistory(locationId, days);
            return ResponseEntity.ok(history);
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }
    
    @GetMapping("/{locationId}/statistics/{days}")
    public ResponseEntity<Map<String, Object>> getWeatherStatistics(
            @PathVariable Long locationId, 
            @PathVariable int days) {
        try {
            Map<String, Object> statistics = historyService.getWeatherStatistics(locationId, days);
            return ResponseEntity.ok(statistics);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }
    
    @GetMapping("/{locationId}/trend/temperature/{days}")
    public ResponseEntity<List<Map<String, Object>>> getTemperatureTrend(
            @PathVariable Long locationId, 
            @PathVariable int days) {
        try {
            List<Map<String, Object>> trend = historyService.getTemperatureTrend(locationId, days);
            return ResponseEntity.ok(trend);
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }
    
    @GetMapping("/{locationId}/trend/humidity/{days}")
    public ResponseEntity<List<Map<String, Object>>> getHumidityTrend(
            @PathVariable Long locationId, 
            @PathVariable int days) {
        try {
            List<Map<String, Object>> trend = historyService.getHumidityTrend(locationId, days);
            return ResponseEntity.ok(trend);
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }
}
