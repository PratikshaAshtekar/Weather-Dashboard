package com.example.weatherdashboard.service;

import com.example.weatherdashboard.entity.WeatherHistory;
import com.example.weatherdashboard.repository.WeatherHistoryRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
public class HistoryService {
    
    private final WeatherHistoryRepository weatherHistoryRepository;
    
    public HistoryService(WeatherHistoryRepository weatherHistoryRepository) {
        this.weatherHistoryRepository = weatherHistoryRepository;
    }
    
    public List<WeatherHistory> getWeatherHistory(Long locationId) {
        return weatherHistoryRepository.findByLocationIdOrderByRecordedAtDesc(locationId);
    }
    
    public List<WeatherHistory> getWeatherHistory(Long locationId, LocalDateTime startDate, LocalDateTime endDate) {
        return weatherHistoryRepository.findByLocationIdAndDateRange(locationId, startDate, endDate);
    }
    
    public List<WeatherHistory> getRecentWeatherHistory(Long locationId, int days) {
        LocalDateTime since = LocalDateTime.now().minusDays(days);
        return weatherHistoryRepository.findByLocationIdAndRecordedAtAfter(locationId, since);
    }
    
    public Map<String, Object> getWeatherStatistics(Long locationId, int days) {
        List<WeatherHistory> history = getRecentWeatherHistory(locationId, days);
        
        if (history.isEmpty()) {
            return Map.of(
                "averageTemperature", 0.0,
                "averageHumidity", 0.0,
                "averagePressure", 0.0,
                "averageWindSpeed", 0.0,
                "totalRecords", 0
            );
        }
        
        double avgTemp = history.stream().mapToDouble(WeatherHistory::getTemperature).average().orElse(0.0);
        double avgHumidity = history.stream().mapToDouble(WeatherHistory::getHumidity).average().orElse(0.0);
        double avgPressure = history.stream().mapToDouble(WeatherHistory::getPressure).average().orElse(0.0);
        double avgWindSpeed = history.stream().mapToDouble(WeatherHistory::getWindSpeed).average().orElse(0.0);
        
        return Map.of(
            "averageTemperature", avgTemp,
            "averageHumidity", avgHumidity,
            "averagePressure", avgPressure,
            "averageWindSpeed", avgWindSpeed,
            "totalRecords", history.size()
        );
    }
    
    public List<Map<String, Object>> getTemperatureTrend(Long locationId, int days) {
        return getRecentWeatherHistory(locationId, days).stream()
            .map(record -> {
                Map<String, Object> map = new HashMap<>();
                map.put("date", record.getRecordedAt());
                map.put("temperature", record.getTemperature());
                return map;
            })
            .collect(Collectors.toList());
    }
    
    public List<Map<String, Object>> getHumidityTrend(Long locationId, int days) {
        return getRecentWeatherHistory(locationId, days).stream()
            .map(record -> {
                Map<String, Object> map = new HashMap<>();
                map.put("date", record.getRecordedAt());
                map.put("humidity", record.getHumidity());
                return map;
            })
            .collect(Collectors.toList());
    }
}
