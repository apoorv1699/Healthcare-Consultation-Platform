package com.example.consultation.repository;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.example.consultation.model.Availability;
import com.example.consultation.model.User;

@Repository
public interface AvailabilityRepository extends JpaRepository<Availability, Long> {
    List<Availability> findByProvider(User provider);

    List<Availability> findByProviderAndIsBookedFalse(User provider);

    // Check if a specific time slot exists for a provider
    boolean existsByProviderAndStartTime(User provider, LocalDateTime startTime);
}
