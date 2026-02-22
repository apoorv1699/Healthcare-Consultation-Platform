package com.example.consultation.controller;

import com.example.consultation.dto.request.ReviewRequest;
import com.example.consultation.dto.response.ReviewResponse;
import com.example.consultation.model.Review;
import com.example.consultation.model.User;
import com.example.consultation.repository.ReviewRepository;
import com.example.consultation.repository.UserRepository;
import com.example.consultation.security.services.UserDetailsImpl;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.stream.Collectors;

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping("/api/reviews")
public class ReviewController {
    @Autowired
    ReviewRepository reviewRepository;

    @Autowired
    UserRepository userRepository;

    @PostMapping("")
    @PreAuthorize("hasRole('USER')")
    public ResponseEntity<?> addReview(@Valid @RequestBody ReviewRequest reviewRequest) {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        UserDetailsImpl userDetails = (UserDetailsImpl) authentication.getPrincipal();

        User reviewer = userRepository.findById(userDetails.getId())
                .orElseThrow(() -> new RuntimeException("Error: Reviewer not found."));

        User doctor = userRepository.findById(reviewRequest.getDoctorId())
                .orElseThrow(() -> new RuntimeException("Error: Doctor not found."));

        Review review = new Review(reviewer, doctor, reviewRequest.getRating(), reviewRequest.getComment());
        reviewRepository.save(review);

        // Update doctor rating (simple average)
        updateDoctorRating(doctor);

        return ResponseEntity.ok("Review added successfully!");
    }

    @GetMapping("/doctor/{doctorId}")
    public ResponseEntity<List<ReviewResponse>> getDoctorReviews(@PathVariable Long doctorId) {
        List<Review> reviews = reviewRepository.findByDoctorId(doctorId);
        List<ReviewResponse> response = reviews.stream()
                .map(review -> new ReviewResponse(
                        review.getId(),
                        review.getReviewer().getUsername(),
                        review.getRating(),
                        review.getComment(),
                        review.getCreatedAt()))
                .collect(Collectors.toList());

        return ResponseEntity.ok(response);
    }

    private void updateDoctorRating(User doctor) {
        List<Review> reviews = reviewRepository.findByDoctorId(doctor.getId());
        double average = reviews.stream().mapToInt(Review::getRating).average().orElse(0.0);
        doctor.setRating(average);
        userRepository.save(doctor);
    }
}
