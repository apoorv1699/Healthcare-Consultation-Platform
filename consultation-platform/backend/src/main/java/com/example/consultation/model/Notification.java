package com.example.consultation.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Entity
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Table(name = "notifications")
public class Notification {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Long recipientId;
    private String content;

    @Enumerated(EnumType.STRING)
    private NotificationType type;

    @Enumerated(EnumType.STRING)
    private NotificationChannel channel;

    private boolean isRead;
    private LocalDateTime timestamp;

    public enum NotificationType {
        BOOKING, CHAT, PAYMENT, REMINDER, SYSTEM
    }

    public enum NotificationChannel {
        IN_APP, EMAIL, PUSH
    }
}
