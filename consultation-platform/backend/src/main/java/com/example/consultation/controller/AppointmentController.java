package com.example.consultation.controller;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import com.example.consultation.model.Appointment;
import com.example.consultation.model.Availability;
import com.example.consultation.model.EAppointmentStatus;
import com.example.consultation.model.User;
import com.example.consultation.dto.request.AvailabilityRequest;
import com.example.consultation.dto.request.BookAppointmentRequest;
import com.example.consultation.dto.response.MessageResponse;
import com.example.consultation.repository.AppointmentRepository;
import com.example.consultation.repository.AvailabilityRepository;
import com.example.consultation.repository.UserRepository;
import com.example.consultation.security.services.UserDetailsImpl;

import org.springframework.security.core.context.SecurityContextHolder;

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping("/api/appointments")
public class AppointmentController {

        @Autowired
        com.example.consultation.service.NotificationService notificationService;

        @PutMapping("/{appointmentId}/status")
        @PreAuthorize("hasRole('PROVIDER')")
        public ResponseEntity<?> updateAppointmentStatus(@PathVariable Long appointmentId,
                        @RequestBody Map<String, String> statusUpdate) {
                UserDetailsImpl userDetails = (UserDetailsImpl) SecurityContextHolder.getContext().getAuthentication()
                                .getPrincipal();

                Appointment appointment = appointmentRepository.findById(appointmentId)
                                .orElseThrow(() -> new RuntimeException("Error: Appointment not found."));

                if (!appointment.getProvider().getId().equals(userDetails.getId())) {
                        return ResponseEntity.badRequest()
                                        .body(new MessageResponse(
                                                        "Error: You are not authorized to update this appointment."));
                }

                String statusStr = statusUpdate.get("status");
                if (statusStr == null) {
                        return ResponseEntity.badRequest().body(new MessageResponse("Error: Status is required."));
                }

                try {
                        EAppointmentStatus newStatus = EAppointmentStatus.valueOf(statusStr);
                        appointment.setStatus(newStatus);

                        // Notify Patient
                        String msg = "Your appointment with Dr. " + appointment.getProvider().getUsername()
                                        + " has been " + newStatus;
                        notificationService.createNotification(
                                        appointment.getPatient().getId(),
                                        msg,
                                        com.example.consultation.model.Notification.NotificationType.BOOKING,
                                        com.example.consultation.model.Notification.NotificationChannel.IN_APP);
                        // Also trigger email if confirmed
                        if (newStatus == EAppointmentStatus.CONFIRMED) {
                                notificationService.createNotification(
                                                appointment.getPatient().getId(),
                                                "Appointment Confirmed! Join link will be available in your dashboard.",
                                                com.example.consultation.model.Notification.NotificationType.BOOKING,
                                                com.example.consultation.model.Notification.NotificationChannel.EMAIL);
                        }

                } catch (IllegalArgumentException e) {
                        return ResponseEntity.badRequest().body(new MessageResponse("Error: Invalid status."));
                }

                appointmentRepository.save(appointment);

                return ResponseEntity.ok(new MessageResponse("Appointment status updated successfully!"));
        }

        @Autowired
        AppointmentRepository appointmentRepository;

        @Autowired
        AvailabilityRepository availabilityRepository;

        @Autowired
        UserRepository userRepository;

        @PostMapping("/availability")
        @PreAuthorize("hasRole('PROVIDER')")
        public ResponseEntity<?> addAvailability(@RequestBody AvailabilityRequest availabilityRequest) {
                UserDetailsImpl userDetails = (UserDetailsImpl) SecurityContextHolder.getContext().getAuthentication()
                                .getPrincipal();
                User provider = userRepository.findById(userDetails.getId())
                                .orElseThrow(() -> new RuntimeException("Error: User not found."));

                Availability availability = new Availability(
                                provider,
                                availabilityRequest.getStartTime(),
                                availabilityRequest.getEndTime());

                availabilityRepository.save(availability);

                return ResponseEntity.ok(new MessageResponse("Availability added successfully!"));
        }

        @GetMapping("/availability/{providerId}")
        public ResponseEntity<List<Availability>> getProviderAvailability(@PathVariable Long providerId) {
                User provider = userRepository.findById(providerId)
                                .orElseThrow(() -> new RuntimeException("Error: Provider not found."));

                List<Availability> availabilities = availabilityRepository.findByProviderAndIsBookedFalse(provider);
                return ResponseEntity.ok(availabilities);
        }

        @PostMapping("/book")
        @PreAuthorize("hasRole('USER')")
        public ResponseEntity<?> bookAppointment(@RequestBody BookAppointmentRequest bookingRequest) {
                UserDetailsImpl userDetails = (UserDetailsImpl) SecurityContextHolder.getContext().getAuthentication()
                                .getPrincipal();
                User patient = userRepository.findById(userDetails.getId())
                                .orElseThrow(() -> new RuntimeException("Error: User not found."));

                User provider = userRepository.findById(bookingRequest.getProviderId())
                                .orElseThrow(() -> new RuntimeException("Error: Provider not found."));

                LocalDateTime appointmentTime = LocalDateTime.parse(bookingRequest.getStartTime(),
                                DateTimeFormatter.ISO_DATE_TIME);

                // Find the availability slot and mark it as booked
                Availability availability = availabilityRepository.findById(bookingRequest.getAvailabilityId())
                                .orElseThrow(() -> new RuntimeException("Error: Availability slot not found"));

                if (availability.getIsBooked()) {
                        return ResponseEntity.badRequest()
                                        .body(new MessageResponse("Error: This slot is already booked!"));
                }

                availability.setIsBooked(true);
                availabilityRepository.save(availability);

                Appointment appointment = new Appointment(
                                patient,
                                provider,
                                appointmentTime,
                                bookingRequest.getReason());

                appointmentRepository.save(appointment);

                // Notify Provider
                notificationService.createNotification(
                                provider.getId(),
                                "New appointment request from " + patient.getUsername(),
                                com.example.consultation.model.Notification.NotificationType.BOOKING,
                                com.example.consultation.model.Notification.NotificationChannel.IN_APP);

                // Notify Patient
                notificationService.createNotification(
                                patient.getId(),
                                "Appointment request sent to Dr. " + provider.getUsername(),
                                com.example.consultation.model.Notification.NotificationType.BOOKING,
                                com.example.consultation.model.Notification.NotificationChannel.IN_APP);

                return ResponseEntity.ok(new MessageResponse("Appointment booked successfully!"));
        }

        @GetMapping("/my-appointments")
        @PreAuthorize("hasRole('USER') or hasRole('PROVIDER')")
        public ResponseEntity<List<Appointment>> getMyAppointments() {
                UserDetailsImpl userDetails = (UserDetailsImpl) SecurityContextHolder.getContext().getAuthentication()
                                .getPrincipal();
                User currentUser = userRepository.findById(userDetails.getId())
                                .orElseThrow(() -> new RuntimeException("Error: User not found."));

                List<Appointment> appointments;

                boolean isProvider = userDetails.getAuthorities().stream()
                                .anyMatch(a -> a.getAuthority().equals("ROLE_PROVIDER"));

                if (isProvider) {
                        appointments = appointmentRepository.findByProvider(currentUser);
                } else {
                        appointments = appointmentRepository.findByPatient(currentUser);
                }

                return ResponseEntity.ok(appointments);
        }
}
