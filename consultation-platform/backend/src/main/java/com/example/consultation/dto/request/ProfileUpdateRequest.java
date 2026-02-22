package com.example.consultation.dto.request;

import jakarta.validation.constraints.Size;
import lombok.Getter;
import lombok.Setter;

import java.util.Set;

@Getter
@Setter
public class ProfileUpdateRequest {
    @Size(max = 500)
    private String specialization;

    private Set<String> skills;

    private String profilePhotoUrl;
}
