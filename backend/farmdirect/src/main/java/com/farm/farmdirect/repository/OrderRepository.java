package com.farm.farmdirect.repository;

import com.farm.farmdirect.entity.Order;
import com.farm.farmdirect.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface OrderRepository extends JpaRepository<Order, Long> {
    List<Order> findByBuyer(User buyer);
    List<Order> findByFarmer(User farmer);
    List<Order> findByLogisticsPartner(User logisticsPartner);
}
