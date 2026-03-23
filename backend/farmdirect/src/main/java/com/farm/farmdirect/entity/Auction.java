package com.farm.farmdirect.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "auctions")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Auction {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @OneToOne
    @JoinColumn(name = "product_id")
    private Product product;
    
    private LocalDateTime startTime;
    private LocalDateTime endTime;
    private Double startingPrice;
    private Double currentHighestBid;
    
    @ManyToOne
    @JoinColumn(name = "highest_bidder_id")
    private User highestBidder;
    
    @Enumerated(EnumType.STRING)
    private Status status = Status.SCHEDULED;
    
    public enum Status {
        SCHEDULED, LIVE, CLOSED
    }
}
