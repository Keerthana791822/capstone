package com.farm.farmdirect.controller;

import com.farm.farmdirect.entity.Chat;
import com.farm.farmdirect.service.ChatService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.*;

@RestController
@RequestMapping("/api/chats")
@RequiredArgsConstructor
public class ChatController {
    private final ChatService chatService;
    
    @PostMapping
    public ResponseEntity<Chat> sendMessage(@RequestBody Chat chat) {
        return ResponseEntity.ok(chatService.sendMessage(chat));
    }
    
    @GetMapping("/between/{user1Id}/{user2Id}")
    public ResponseEntity<List<Chat>> getChatsBetweenUsers(
            @PathVariable Long user1Id,
            @PathVariable Long user2Id) {
        return ResponseEntity.ok(chatService.getChatsBetweenUsers(user1Id, user2Id));
    }
    
    @GetMapping("/product/{productId}")
    public ResponseEntity<List<Chat>> getProductChats(@PathVariable Long productId) {
        return ResponseEntity.ok(chatService.getProductChats(productId));
    }
    
    @PutMapping("/{chatId}/read")
    public ResponseEntity<Chat> markAsRead(@PathVariable Long chatId) {
        return ResponseEntity.ok(chatService.markAsRead(chatId));
    }
    
    @GetMapping("/unread/{userId}")
    public ResponseEntity<List<Chat>> getUnreadMessages(@PathVariable Long userId) {
        return ResponseEntity.ok(chatService.getUnreadMessages(userId));
    }
}
