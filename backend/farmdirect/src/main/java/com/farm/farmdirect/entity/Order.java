package com.farm.farmdirect.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "orders")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Order {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @ManyToOne
    @JoinColumn(name = "buyer_id")
    private User buyer;
    
    @ManyToOne
    @JoinColumn(name = "farmer_id")
    private User farmer;
    
    @ManyToOne
    @JoinColumn(name = "product_id")
    private Product product;
    
    private Double quantity;
    private Double totalPrice;
    
    @Enumerated(EnumType.STRING)
    private OrderType orderType;
    
    @Enumerated(EnumType.STRING)
    private PaymentStatus paymentStatus = PaymentStatus.PENDING;
    
    @Enumerated(EnumType.STRING)
    private DeliveryStatus deliveryStatus = DeliveryStatus.PROCESSING;
    
    @ManyToOne
    @JoinColumn(name = "logistics_partner_id")
    private User logisticsPartner;
    
    private String trackingNumber;
    
    @Column(updatable = false)
    private LocalDateTime createdDate = LocalDateTime.now();
    
    public enum OrderType {
        DIRECT, AUCTION
    }
    
    public enum PaymentStatus {
        PENDING, PAID, FAILED
    }
    
    public enum DeliveryStatus {
        PROCESSING, SHIPPED, DELIVERED
    }
}
