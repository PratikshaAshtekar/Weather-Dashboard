package com.example.weatherdashboard.repository;

import com.example.weatherdashboard.entity.WeatherHistory;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface WeatherHistoryRepository extends JpaRepository<WeatherHistory, Long> {
    List<WeatherHistory> findByLocationIdOrderByRecordedAtDesc(Long locationId);
    List<WeatherHistory> findByLocationIdOrderByDateDesc(Long locationId);
    
    List<WeatherHistory> findByLocationIdAndRecordedAtAfter(Long locationId, LocalDateTime since);
    
    @Query("SELECT wh FROM WeatherHistory wh WHERE wh.location.id = :locationId AND wh.recordedAt BETWEEN :startDate AND :endDate ORDER BY wh.recordedAt DESC")
    List<WeatherHistory> findByLocationIdAndDateRange(@Param("locationId") Long locationId, 
                                                      @Param("startDate") LocalDateTime startDate, 
                                                      @Param("endDate") LocalDateTime endDate);
}
