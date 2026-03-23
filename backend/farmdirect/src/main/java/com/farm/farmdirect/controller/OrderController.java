package com.farm.farmdirect.controller;

import com.farm.farmdirect.entity.Order;
import com.farm.farmdirect.service.OrderService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.*;

@RestController
@RequestMapping("/api/orders")
@RequiredArgsConstructor
public class OrderController {
    private final OrderService orderService;
    
    @PostMapping
    public ResponseEntity<Order> createOrder(@RequestBody Order order) {
        return ResponseEntity.ok(orderService.createOrder(order));
    }
    
    @GetMapping("/buyer/{buyerId}")
    public ResponseEntity<List<Order>> getBuyerOrders(@PathVariable Long buyerId) {
        return ResponseEntity.ok(orderService.getBuyerOrders(buyerId));
    }
    
    @GetMapping("/farmer/{farmerId}")
    public ResponseEntity<List<Order>> getFarmerOrders(@PathVariable Long farmerId) {
        return ResponseEntity.ok(orderService.getFarmerOrders(farmerId));
    }
    
    @GetMapping("/logistics/{logisticsId}")
    public ResponseEntity<List<Order>> getLogisticsOrders(@PathVariable Long logisticsId) {
        return ResponseEntity.ok(orderService.getLogisticsOrders(logisticsId));
    }
    
    @GetMapping
    public ResponseEntity<List<Order>> getAllOrders() {
        return ResponseEntity.ok(orderService.getAllOrders());
    }
    
    @PutMapping("/{orderId}/payment")
    public ResponseEntity<Order> updatePaymentStatus(
            @PathVariable Long orderId,
            @RequestParam Order.PaymentStatus status) {
        return ResponseEntity.ok(orderService.updatePaymentStatus(orderId, status));
    }
    
    @PutMapping("/{orderId}/delivery")
    public ResponseEntity<Order> updateDeliveryStatus(
            @PathVariable Long orderId,
            @RequestParam Order.DeliveryStatus status) {
        return ResponseEntity.ok(orderService.updateDeliveryStatus(orderId, status));
    }
    
    @PutMapping("/{orderId}/assign-logistics")
    public ResponseEntity<Order> assignLogistics(
            @PathVariable Long orderId,
            @RequestParam Long logisticsId) {
        return ResponseEntity.ok(orderService.assignLogistics(orderId, logisticsId));
    }
}
