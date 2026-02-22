package com.example.consultation.repository;

import com.example.consultation.model.ChatMessage;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ChatMessageRepository extends JpaRepository<ChatMessage, Long> {
    List<ChatMessage> findByChatId(String chatId);

    java.util.Optional<ChatMessage> findTopByChatIdOrderByTimestampDesc(String chatId);
}
