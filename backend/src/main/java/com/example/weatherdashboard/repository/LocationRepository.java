package com.example.weatherdashboard.repository;

import com.example.weatherdashboard.entity.Location;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface LocationRepository extends JpaRepository<Location, Long> {
    List<Location> findByUserId(Long userId);
    List<Location> findByNameContainingIgnoreCase(String name);
}
