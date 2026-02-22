package com.example.consultation.controller;

import com.example.consultation.dto.request.ProfileUpdateRequest;
import com.example.consultation.dto.response.ProfileResponse;
import com.example.consultation.model.User;
import com.example.consultation.repository.UserRepository;
import com.example.consultation.security.services.UserDetailsImpl;
import java.util.List;
import java.util.stream.Collectors;

import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.stream.Collectors;

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping("/api/profile")
public class ProfileController {
    @Autowired
    UserRepository userRepository;

    @GetMapping("/user/{username}")
    public ResponseEntity<?> getUserProfile(@PathVariable String username) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("Error: User not found."));

        return ResponseEntity.ok(new ProfileResponse(
                user.getId(),
                user.getUsername(),
                user.getEmail(),
                user.getRoles().stream().map(role -> role.getName().name()).collect(Collectors.toSet()),
                user.getSpecialization(),
                user.getSkills(),
                user.getProfilePhotoUrl(),
                user.getRating()));
    }

    @GetMapping("/providers")
    public ResponseEntity<List<ProfileResponse>> getProviders() {
        List<User> providers = userRepository.findByRoles_Name(com.example.consultation.model.ERole.ROLE_PROVIDER);
        List<ProfileResponse> response = providers.stream().map(user -> new ProfileResponse(
                user.getId(),
                user.getUsername(),
                user.getEmail(),
                user.getRoles().stream().map(role -> role.getName().name()).collect(Collectors.toSet()),
                user.getSpecialization(),
                user.getSkills(),
                user.getProfilePhotoUrl(),
                user.getRating())).toList();
        return ResponseEntity.ok(response);
    }

    @GetMapping("/me")
    @PreAuthorize("hasRole('USER') or hasRole('MODERATOR') or hasRole('ADMIN')")
    public ResponseEntity<?> getCurrentProfile() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        UserDetailsImpl userDetails = (UserDetailsImpl) authentication.getPrincipal();

        User user = userRepository.findById(userDetails.getId())
                .orElseThrow(() -> new RuntimeException("Error: User not found."));

        return ResponseEntity.ok(new ProfileResponse(
                user.getId(),
                user.getUsername(),
                user.getEmail(),
                user.getRoles().stream().map(role -> role.getName().name()).collect(Collectors.toSet()),
                user.getSpecialization(),
                user.getSkills(),
                user.getProfilePhotoUrl(),
                user.getRating()));
    }

    @PutMapping("")
    @PreAuthorize("hasRole('USER') or hasRole('MODERATOR') or hasRole('ADMIN')")
    public ResponseEntity<?> updateProfile(@Valid @RequestBody ProfileUpdateRequest updateRequest) {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        UserDetailsImpl userDetails = (UserDetailsImpl) authentication.getPrincipal();

        User user = userRepository.findById(userDetails.getId())
                .orElseThrow(() -> new RuntimeException("Error: User not found."));

        if (updateRequest.getSpecialization() != null) {
            user.setSpecialization(updateRequest.getSpecialization());
        }
        if (updateRequest.getSkills() != null) {
            user.setSkills(updateRequest.getSkills());
        }
        if (updateRequest.getProfilePhotoUrl() != null) {
            user.setProfilePhotoUrl(updateRequest.getProfilePhotoUrl());
        }

        userRepository.save(user);

        return ResponseEntity.ok("Profile updated successfully!");
    }
}
