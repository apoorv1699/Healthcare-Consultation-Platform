package com.example.consultation.controller;

import com.example.consultation.model.ChatMessage;
import com.example.consultation.model.ChatNotification;
import com.example.consultation.service.ChatService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.handler.annotation.Payload;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

import java.time.LocalDateTime;
import java.util.List;

@Controller
@RequiredArgsConstructor
@org.springframework.web.bind.annotation.RequestMapping("/api")
public class ChatController {

    private final SimpMessagingTemplate messagingTemplate;
    private final ChatService chatService;

    @MessageMapping("/chat")
    public void processMessage(@Payload ChatMessage chatMessage) {
        var chatId = chatService.getChatId(chatMessage.getSenderId(), chatMessage.getRecipientId(), true);
        chatMessage.setChatId(chatId);
        chatMessage.setTimestamp(LocalDateTime.now());
        chatMessage.setStatus(ChatMessage.MessageStatus.RECEIVED);

        ChatMessage saved = chatService.save(chatMessage);

        messagingTemplate.convertAndSend(
                "/topic/messages/" + chatMessage.getRecipientId(),
                new ChatNotification(
                        saved.getId(),
                        saved.getSenderId(),
                        saved.getSenderId().toString()));
    } // Note: Actual message content might need to be sent depending on frontend
      // logic,
      // or frontend fetches it. Usually we send the message itself.
      // Let's adjust to send the message itself to the specific user queue.

    @GetMapping("/messages/{senderId}/{recipientId}")
    public ResponseEntity<List<ChatMessage>> findChatMessages(@PathVariable Long senderId,
            @PathVariable Long recipientId) {
        return ResponseEntity.ok(chatService.findChatMessages(senderId, recipientId));
    }

    @GetMapping("/conversations/{userId}")
    public ResponseEntity<List<com.example.consultation.dto.response.ConversationResponse>> getConversations(
            @PathVariable Long userId) {
        return ResponseEntity.ok(chatService.getRecentConversations(userId));
    }
}
