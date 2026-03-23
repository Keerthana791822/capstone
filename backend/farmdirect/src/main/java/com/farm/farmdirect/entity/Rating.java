package com.farm.farmdirect.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "ratings")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Rating {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @ManyToOne
    @JoinColumn(name = "farmer_id")
    private User farmer;
    
    @ManyToOne
    @JoinColumn(name = "buyer_id")
    private User buyer;
    
    private Integer rating;
    
    @Column(length = 1000)
    private String reviewText;
    
    private Double sentimentScore;
}
