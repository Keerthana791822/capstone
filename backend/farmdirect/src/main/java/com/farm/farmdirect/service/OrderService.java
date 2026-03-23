package com.farm.farmdirect.service;

import com.farm.farmdirect.entity.*;
import com.farm.farmdirect.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.*;

@Service
@RequiredArgsConstructor
public class OrderService {
    private final OrderRepository orderRepository;
    private final UserRepository userRepository;
    private final ProductRepository productRepository;
    
    public Order createOrder(Order order) {
        return orderRepository.save(order);
    }
    
    public Order createOrderFromAuction(Auction auction) {
        Order order = Order.builder()
                .buyer(auction.getHighestBidder())
                .farmer(auction.getProduct().getFarmer())
                .product(auction.getProduct())
                .quantity(auction.getProduct().getQuantityAvailable())
                .totalPrice(auction.getCurrentHighestBid())
                .orderType(Order.OrderType.AUCTION)
                .paymentStatus(Order.PaymentStatus.PENDING)
                .deliveryStatus(Order.DeliveryStatus.PROCESSING)
                .build();
        
        Product product = auction.getProduct();
        product.setStatus(Product.Status.SOLD);
        productRepository.save(product);
        
        return orderRepository.save(order);
    }
    
    public List<Order> getBuyerOrders(Long buyerId) {
        User buyer = userRepository.findById(buyerId).orElseThrow();
        return orderRepository.findByBuyer(buyer);
    }
    
    public List<Order> getFarmerOrders(Long farmerId) {
        User farmer = userRepository.findById(farmerId).orElseThrow();
        return orderRepository.findByFarmer(farmer);
    }
    
    public List<Order> getLogisticsOrders(Long logisticsId) {
        User logistics = userRepository.findById(logisticsId).orElseThrow();
        return orderRepository.findByLogisticsPartner(logistics);
    }
    
    public Order updatePaymentStatus(Long orderId, Order.PaymentStatus status) {
        Order order = orderRepository.findById(orderId).orElseThrow();
        order.setPaymentStatus(status);
        return orderRepository.save(order);
    }
    
    public Order updateDeliveryStatus(Long orderId, Order.DeliveryStatus status) {
        Order order = orderRepository.findById(orderId).orElseThrow();
        order.setDeliveryStatus(status);
        return orderRepository.save(order);
    }
    
    public Order assignLogistics(Long orderId, Long logisticsId) {
        Order order = orderRepository.findById(orderId).orElseThrow();
        User logistics = userRepository.findById(logisticsId).orElseThrow();
        order.setLogisticsPartner(logistics);
        return orderRepository.save(order);
    }
    
    public List<Order> getAllOrders() {
        return orderRepository.findAll();
    }
}
