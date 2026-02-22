package com.example.consultation.service;

import com.example.consultation.model.ChatMessage;
import com.example.consultation.model.ChatRoom;
import com.example.consultation.repository.ChatMessageRepository;
import com.example.consultation.repository.ChatRoomRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class ChatService {

    private final ChatMessageRepository chatMessageRepository;
    private final ChatRoomRepository chatRoomRepository;

    public String getChatId(Long senderId, Long recipientId, boolean createNewRoomIfNotExists) {
        return chatRoomRepository
                .findBySenderIdAndRecipientId(senderId, recipientId)
                .map(ChatRoom::getChatId)
                .orElseGet(() -> {
                    if (!createNewRoomIfNotExists) {
                        return Optional.<String>empty().orElse("error_chat_id");
                    }
                    var chatId = String.format("%s_%s", senderId, recipientId);

                    ChatRoom senderRecipient = ChatRoom.builder()
                            .chatId(chatId)
                            .senderId(senderId)
                            .recipientId(recipientId)
                            .build();

                    ChatRoom recipientSender = ChatRoom.builder()
                            .chatId(chatId)
                            .senderId(recipientId)
                            .recipientId(senderId)
                            .build();

                    chatRoomRepository.save(senderRecipient);
                    chatRoomRepository.save(recipientSender);

                    return chatId;
                });
    }

    public ChatMessage save(ChatMessage chatMessage) {
        // Ensure status is set
        // chatMessage.setStatus(ChatMessage.MessageStatus.RECEIVED);
        // We can set status or timestamp inside controller or here
        return chatMessageRepository.save(chatMessage);
    }

    public List<ChatMessage> findChatMessages(Long senderId, Long recipientId) {
        var chatId = getChatId(senderId, recipientId, false);
        return chatId != null ? chatMessageRepository.findByChatId(chatId) : new ArrayList<>();
    }

    @org.springframework.beans.factory.annotation.Autowired
    private com.example.consultation.repository.UserRepository userRepository;

    public List<com.example.consultation.dto.response.ConversationResponse> getRecentConversations(Long userId) {
        List<ChatRoom> chatRooms = chatRoomRepository.findBySenderId(userId);
        List<com.example.consultation.dto.response.ConversationResponse> conversations = new ArrayList<>();

        for (ChatRoom room : chatRooms) {
            var lastMessageOpt = chatMessageRepository.findTopByChatIdOrderByTimestampDesc(room.getChatId());
            if (lastMessageOpt.isPresent()) {
                ChatMessage lastMsg = lastMessageOpt.get();
                String recipientName = userRepository.findById(room.getRecipientId())
                        .map(com.example.consultation.model.User::getUsername) // Assuming username is the display name
                        .orElse("Unknown");

                conversations.add(new com.example.consultation.dto.response.ConversationResponse(
                        room.getRecipientId(),
                        recipientName,
                        lastMsg.getContent(),
                        lastMsg.getTimestamp(),
                        0 // Unread count to be implemented later
                ));
            }
        }

        // Sort by timestamp desc
        conversations.sort((c1, c2) -> c2.getTimestamp().compareTo(c1.getTimestamp()));
        return conversations;
    }
}
