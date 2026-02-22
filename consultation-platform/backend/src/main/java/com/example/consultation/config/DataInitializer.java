package com.example.consultation.config;

import java.util.HashSet;
import java.util.Set;

import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.transaction.annotation.Transactional;

import com.example.consultation.model.ERole;
import com.example.consultation.model.Role;
import com.example.consultation.model.User;
import com.example.consultation.repository.RoleRepository;
import com.example.consultation.repository.UserRepository;
import com.example.consultation.repository.AvailabilityRepository;
import com.example.consultation.model.Availability;
import java.time.LocalDateTime;

@Configuration
public class DataInitializer {

    @Bean
    @Transactional
    public CommandLineRunner initRoles(RoleRepository roleRepository, UserRepository userRepository,

            AvailabilityRepository availabilityRepository, PasswordEncoder encoder) {
        return args -> {
            if (roleRepository.count() == 0) {
                roleRepository.save(new Role(1, ERole.ROLE_USER));
                roleRepository.save(new Role(2, ERole.ROLE_PROVIDER));
                roleRepository.save(new Role(3, ERole.ROLE_ADMIN));
            }

            if (!userRepository.existsByUsername("patient")) {
                User user = new User("patient", "patient@example.com", encoder.encode("password123"));
                Set<Role> roles = new HashSet<>();
                Role userRole = roleRepository.findByName(ERole.ROLE_USER)
                        .orElseThrow(() -> new RuntimeException("Error: Role is not found."));
                roles.add(userRole);
                user.setRoles(roles);
                userRepository.save(user);
                System.out.println("Test User 'patient' created");
            }

            if (!userRepository.existsByUsername("doctor")) {
                User user = new User("doctor", "doctor@example.com", encoder.encode("password123"));
                Set<Role> roles = new HashSet<>();
                Role modRole = roleRepository.findByName(ERole.ROLE_PROVIDER)
                        .orElseThrow(() -> new RuntimeException("Error: Role is not found."));
                roles.add(modRole);
                user.setRoles(roles);
                user.setSpecialization("Cardiologist");
                user.setSkills(Set.of("Heart Surgery", "General Cardiology"));
                userRepository.save(user);
                System.out.println("Test User 'doctor' created");

            } else {
                // Ensure existing doctor has ROLE_PROVIDER
                User doctor = userRepository.findByUsername("doctor").get();
                boolean hasProviderRole = doctor.getRoles().stream()
                        .anyMatch(r -> r.getName() == ERole.ROLE_PROVIDER);

                boolean userUpdated = false;
                if (!hasProviderRole) {
                    Role providerRole = roleRepository.findByName(ERole.ROLE_PROVIDER)
                            .orElseThrow(() -> new RuntimeException("Error: Role is not found."));
                    doctor.getRoles().add(providerRole);
                    userUpdated = true;
                }

                if (doctor.getSpecialization() == null) {
                    doctor.setSpecialization("Cardiologist");
                    doctor.setSkills(Set.of("Heart Surgery", "General Cardiology"));
                    userUpdated = true;
                }

                if (userUpdated) {
                    userRepository.save(doctor);
                    System.out.println("Updated 'doctor' user details");
                }
            }

            // Create Availability Slots for 'doctor'
            User doctor = userRepository.findByUsername("doctor").orElse(null);
            if (doctor != null && availabilityRepository.count() == 0) {
                LocalDateTime tomorrow = LocalDateTime.now().plusDays(1).withHour(10).withMinute(0).withSecond(0)
                        .withNano(0);

                // Slot 1: Tomorrow 10:00 - 11:00
                availabilityRepository.save(new Availability(doctor, tomorrow, tomorrow.plusHours(1)));

                // Slot 2: Tomorrow 14:00 - 15:00
                availabilityRepository.save(new Availability(doctor, tomorrow.plusHours(4), tomorrow.plusHours(5)));

                // Slot 3: Day after tomorrow 11:00 - 12:00
                LocalDateTime dayAfter = tomorrow.plusDays(1).withHour(11).withMinute(0);
                availabilityRepository.save(new Availability(doctor, dayAfter, dayAfter.plusHours(1)));

                System.out.println("Seeded availability slots for 'doctor'");
            }
        };
    }
}
