package com.example.consultation.service;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.Map;

@Service
@RequiredArgsConstructor
public class FCMService {

    public void sendPushNotification(Long recipientId, String title, String body, Map<String, String> data) {
        // Placeholder for Firebase Cloud Messaging logic
        System.out.println("[FCM] Sending Push Notification to User " + recipientId + ": " + title + " - " + body);
    }
}
