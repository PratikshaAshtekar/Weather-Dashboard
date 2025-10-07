package com.example.weatherdashboard.controller;

import com.example.weatherdashboard.entity.Alert;
import com.example.weatherdashboard.service.AlertService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/alerts")
@CrossOrigin(origins = {"http://localhost:3000", "http://localhost:3001"})
public class AlertController {
    
    @Autowired
    private AlertService alertService;
    
    @GetMapping("/user/{userId}")
    public ResponseEntity<List<Alert>> getUserAlerts(@PathVariable Long userId) {
        try {
            List<Alert> alerts = alertService.getUserAlerts(userId);
            return ResponseEntity.ok(alerts);
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }
    
    @GetMapping("/user/{userId}/active")
    public ResponseEntity<List<Alert>> getActiveAlerts(@PathVariable Long userId) {
        try {
            List<Alert> alerts = alertService.getActiveAlerts(userId);
            return ResponseEntity.ok(alerts);
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }
    
    @PostMapping
    public ResponseEntity<Alert> createAlert(@RequestBody Alert alert) {
        try {
            Alert createdAlert = alertService.createAlert(alert);
            return ResponseEntity.ok(createdAlert);
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }
    
    @PutMapping("/{alertId}")
    public ResponseEntity<Alert> updateAlert(@PathVariable Long alertId, @RequestBody Alert alertDetails) {
        try {
            Alert updatedAlert = alertService.updateAlert(alertId, alertDetails);
            return ResponseEntity.ok(updatedAlert);
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }
    
    @DeleteMapping("/{alertId}")
    public ResponseEntity<Map<String, String>> deleteAlert(@PathVariable Long alertId) {
        try {
            alertService.deleteAlert(alertId);
            return ResponseEntity.ok(Map.of("message", "Alert deleted successfully"));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }
}
