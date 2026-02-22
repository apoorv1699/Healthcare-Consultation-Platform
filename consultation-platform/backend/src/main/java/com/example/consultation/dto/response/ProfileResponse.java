package com.example.consultation.dto.response;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.Setter;

import java.util.Set;

@Getter
@Setter
@AllArgsConstructor
public class ProfileResponse {
    private Long id;
    private String username;
    private String email;
    private Set<String> roles;
    private String specialization;
    private Set<String> skills;
    private String profilePhotoUrl;
    private Double rating;
}
