package com.farm.farmdirect.service;

import com.farm.farmdirect.entity.*;
import com.farm.farmdirect.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Service;
import java.util.*;

@Service
@RequiredArgsConstructor
public class ChatService {
    private final ChatRepository chatRepository;
    private final UserRepository userRepository;
    private final ProductRepository productRepository;
    private final SimpMessagingTemplate messagingTemplate;
    
    public Chat sendMessage(Chat chat) {
        Chat saved = chatRepository.save(chat);
        messagingTemplate.convertAndSend("/topic/chat/" + chat.getReceiver().getId(), saved);
        return saved;
    }
    
    public List<Chat> getChatsBetweenUsers(Long user1Id, Long user2Id) {
        User user1 = userRepository.findById(user1Id).orElseThrow();
        User user2 = userRepository.findById(user2Id).orElseThrow();
        return chatRepository.findChatsBetweenUsers(user1, user2);
    }
    
    public List<Chat> getProductChats(Long productId) {
        Product product = productRepository.findById(productId).orElseThrow();
        return chatRepository.findByProductOrderByCreatedDateAsc(product);
    }
    
    public Chat markAsRead(Long chatId) {
        Chat chat = chatRepository.findById(chatId).orElseThrow();
        chat.setIsRead(true);
        return chatRepository.save(chat);
    }
    
    public List<Chat> getUnreadMessages(Long userId) {
        User user = userRepository.findById(userId).orElseThrow();
        return chatRepository.findUnreadMessages(user);
    }
}
