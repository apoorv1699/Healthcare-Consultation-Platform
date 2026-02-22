package com.example.consultation.controller;

import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping("/api/test")
public class TestController {
    @GetMapping("/all")
    public String allAccess() {
        return "Public Content.";
    }

    @GetMapping("/user")
    @PreAuthorize("hasRole('USER') or hasRole('PROVIDER') or hasRole('ADMIN')")
    public String userAccess() {
        return "User Content.";
    }

    @GetMapping("/provider")
    @PreAuthorize("hasRole('PROVIDER')")
    public String moderatorAccess() {
        return "Provider Board.";
    }

    public String adminAccess() {
        return "Admin Board.";
    }

    @org.springframework.beans.factory.annotation.Autowired
    private com.example.consultation.service.NotificationService notificationService;

    @org.springframework.web.bind.annotation.PostMapping("/notify/{userId}")
    public String sendTestNotification(@org.springframework.web.bind.annotation.PathVariable Long userId) {
        notificationService.createNotification(
                userId,
                "This is a test notification from the backend!",
                com.example.consultation.model.Notification.NotificationType.BOOKING,
                com.example.consultation.model.Notification.NotificationChannel.IN_APP);
        return "Notification sent to user " + userId;
    }
}
