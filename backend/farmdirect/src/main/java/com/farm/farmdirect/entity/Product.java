package com.farm.farmdirect.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "products")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Product {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    private String title;
    
    @Column(length = 1000)
    private String description;
    
    private String category;
    
    @ManyToOne
    @JoinColumn(name = "farmer_id")
    private User farmer;
    
    private Double quantityAvailable;
    private Double basePrice;
    private Double currentMarketPrice;
    private Double predictedPrice;
    private String grade;
    private Double gradingConfidence;
    private Double defectPercentage;
    private String imageUrl;
    private Boolean isAuctionEnabled = false;
    
    @Enumerated(EnumType.STRING)
    private Status status = Status.AVAILABLE;
    
    @Column(updatable = false)
    private LocalDateTime createdDate = LocalDateTime.now();
    
    public enum Status {
        AVAILABLE, SOLD, AUCTION
    }
}
