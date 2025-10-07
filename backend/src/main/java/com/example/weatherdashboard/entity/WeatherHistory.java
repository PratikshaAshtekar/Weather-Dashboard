package com.example.weatherdashboard.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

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
    
    @Column(name = "recorded_at")
    private LocalDateTime recordedAt;
    
    @Column(name = "date")
    private LocalDateTime date;
    
    @NotNull
    private Double temperature;
    
    @NotNull
    private Double humidity;
    
    @NotNull
    private Double pressure;
    
    private Double windSpeed;
}
