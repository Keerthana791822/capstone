package com.farm.farmdirect.repository;

import com.farm.farmdirect.entity.Notification;
import com.farm.farmdirect.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface NotificationRepository extends JpaRepository<Notification, Long> {
    List<Notification> findByUserOrderByCreatedDateDesc(User user);
    List<Notification> findByUserAndReadStatus(User user, Boolean readStatus);
}
