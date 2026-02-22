package com.example.consultation.controller;

import com.example.consultation.dto.response.DashboardResponse;
import com.example.consultation.model.User;
import com.example.consultation.repository.ReviewRepository;
import com.example.consultation.repository.UserRepository;
import com.example.consultation.security.services.UserDetailsImpl;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.stream.Collectors;

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping("/api/dashboard")
public class DashboardController {
        @Autowired
        UserRepository userRepository;

        @Autowired
        ReviewRepository reviewRepository;

        @Autowired
        com.example.consultation.repository.AppointmentRepository appointmentRepository;

        @GetMapping("")
        @PreAuthorize("hasRole('USER') or hasRole('PROVIDER') or hasRole('ADMIN')")
        public ResponseEntity<?> getDashboardData() {
                Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
                UserDetailsImpl userDetails = (UserDetailsImpl) authentication.getPrincipal();

                User user = userRepository.findById(userDetails.getId())
                                .orElseThrow(() -> new RuntimeException("Error: User not found."));

                List<String> roles = userDetails.getAuthorities().stream()
                                .map(GrantedAuthority::getAuthority)
                                .collect(Collectors.toList());

                if (roles.contains("ROLE_PROVIDER")) {
                        long totalAppointments = appointmentRepository.findByProvider(user).size();
                        long pendingAppointments = appointmentRepository.findByProvider(user).stream()
                                        .filter(a -> a.getStatus() == com.example.consultation.model.EAppointmentStatus.PENDING)
                                        .count();

                        double averageRating = user.getRating() != null ? user.getRating() : 0.0;
                        long totalReviews = reviewRepository.findByDoctorId(user.getId()).size();

                        return ResponseEntity
                                        .ok(new DashboardResponse("provider", totalAppointments, pendingAppointments,
                                                        averageRating, totalReviews));
                } else {
                        long totalAppointments = appointmentRepository.findByPatient(user).size();
                        long pendingAppointments = appointmentRepository.findByPatient(user).stream()
                                        .filter(a -> a.getStatus() == com.example.consultation.model.EAppointmentStatus.PENDING)
                                        .count();

                        return ResponseEntity.ok(
                                        new DashboardResponse("user", totalAppointments, pendingAppointments, 0.0, 0));
                }
        }
}
