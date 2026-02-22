package com.example.consultation.dto.response;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDateTime;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class ConversationResponse {
    private Long recipientId;
    private String recipientName;
    private String lastMessage;
    private LocalDateTime timestamp;
    private int unreadCount;
}
