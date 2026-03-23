package com.farm.farmdirect.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "bids")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Bid {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @ManyToOne
    @JoinColumn(name = "auction_id")
    private Auction auction;
    
    @ManyToOne
    @JoinColumn(name = "bidder_id")
    private User bidder;
    
    private Double amount;
    
    @Column(updatable = false)
    private LocalDateTime bidTime = LocalDateTime.now();
}
