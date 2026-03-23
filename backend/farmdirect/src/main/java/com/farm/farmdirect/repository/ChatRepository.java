package com.farm.farmdirect.repository;

import com.farm.farmdirect.entity.Chat;
import com.farm.farmdirect.entity.User;
import com.farm.farmdirect.entity.Product;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import java.util.List;

public interface ChatRepository extends JpaRepository<Chat, Long> {
    @Query("SELECT c FROM Chat c WHERE (c.sender = ?1 AND c.receiver = ?2) OR (c.sender = ?2 AND c.receiver = ?1) ORDER BY c.createdDate ASC")
    List<Chat> findChatsBetweenUsers(User user1, User user2);
    
    List<Chat> findByProductOrderByCreatedDateAsc(Product product);
    
    @Query("SELECT c FROM Chat c WHERE c.receiver = ?1 AND c.isRead = false")
    List<Chat> findUnreadMessages(User receiver);
}
