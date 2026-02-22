package com.example.consultation.service;

import com.example.consultation.model.Notification;
import com.example.consultation.repository.NotificationRepository;
import com.example.consultation.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;

@Service
@RequiredArgsConstructor
public class NotificationService {

    private final NotificationRepository notificationRepository;
    private final SimpMessagingTemplate messagingTemplate;
    private final EmailService emailService;
    private final UserRepository userRepository;
    private final FCMService fcmService;

    public void createNotification(Long recipientId, String content, Notification.NotificationType type,
            Notification.NotificationChannel channel) {

        Notification notification = Notification.builder()
                .recipientId(recipientId)
                .content(content)
                .type(type)
                .channel(channel)
                .isRead(false)
                .timestamp(LocalDateTime.now())
                .build();

        Notification savedNotification = notificationRepository.save(notification);

        messagingTemplate.convertAndSend("/topic/notifications/" + recipientId, savedNotification);

        if (channel == Notification.NotificationChannel.EMAIL) {
            userRepository.findById(recipientId).ifPresent(user -> {
                String subject = "New Notification: " + type;
                String htmlBody = "<h3>Hello " + user.getUsername() + ",</h3><p>" + content
                        + "</p><p>Regards,<br>ConsultPro Team</p>";
                emailService.sendHtmlMessage(user.getEmail(), subject, htmlBody);
            });
        }

        if (channel == Notification.NotificationChannel.PUSH) {
            fcmService.sendPushNotification(recipientId, "ConsultPro Alert", content, null);
        }
    }
}
