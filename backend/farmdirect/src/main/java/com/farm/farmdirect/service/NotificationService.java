package com.farm.farmdirect.service;

import com.farm.farmdirect.entity.*;
import com.farm.farmdirect.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.*;

@Service
@RequiredArgsConstructor
public class NotificationService {
    private final NotificationRepository notificationRepository;
    private final UserRepository userRepository;
    
    public Notification createNotification(Long userId, String message, String type) {
        User user = userRepository.findById(userId).orElseThrow();
        Notification notification = Notification.builder()
                .user(user)
                .message(message)
                .type(type)
                .readStatus(false)
                .build();
        return notificationRepository.save(notification);
    }
    
    public List<Notification> getUserNotifications(Long userId) {
        User user = userRepository.findById(userId).orElseThrow();
        return notificationRepository.findByUserOrderByCreatedDateDesc(user);
    }
    
    public List<Notification> getUnreadNotifications(Long userId) {
        User user = userRepository.findById(userId).orElseThrow();
        return notificationRepository.findByUserAndReadStatus(user, false);
    }
    
    public Notification markAsRead(Long notificationId) {
        Notification notification = notificationRepository.findById(notificationId).orElseThrow();
        notification.setReadStatus(true);
        return notificationRepository.save(notification);
    }
    
    public void notifyAuctionStart(Auction auction) {
        List<User> buyers = userRepository.findByRole(User.Role.BUYER);
        buyers.addAll(userRepository.findByRole(User.Role.RETAILER));
        
        for (User buyer : buyers) {
            createNotification(
                buyer.getId(),
                "Auction started for " + auction.getProduct().getTitle(),
                "AUCTION_START"
            );
        }
    }
}
