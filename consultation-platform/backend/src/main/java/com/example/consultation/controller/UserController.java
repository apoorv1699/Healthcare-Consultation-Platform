package com.example.consultation.controller;

import com.example.consultation.model.ERole;
import com.example.consultation.model.User;
import com.example.consultation.repository.RoleRepository;
import com.example.consultation.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping("/api/user")
public class UserController {

    @Autowired
    UserRepository userRepository;

    @Autowired
    RoleRepository roleRepository;

    @GetMapping("/providers")
    @PreAuthorize("hasRole('USER') or hasRole('PROVIDER') or hasRole('ADMIN')")
    public ResponseEntity<List<User>> getProviders() {
        List<User> providers = userRepository.findByRoles_Name(ERole.ROLE_PROVIDER);
        return ResponseEntity.ok(providers);
    }
}
