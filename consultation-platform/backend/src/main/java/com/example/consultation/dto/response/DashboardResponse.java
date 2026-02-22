package com.example.consultation.dto.response;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
@AllArgsConstructor
public class DashboardResponse {
    private String role;
    private long totalAppointments;
    private long pendingAppointments;
    private double averageRating; // For doctors
    private long totalReviews; // For doctors
    // Add more fields as needed
}
