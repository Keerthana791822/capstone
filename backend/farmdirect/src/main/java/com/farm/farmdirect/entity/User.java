package com.farm.farmdirect.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "users")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class User {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    private String name;
    
    @Column(unique = true)
    private String email;
    
    private String password;
    private String phone;
    
    @Enumerated(EnumType.STRING)
    private Role role;
    
    private String location;
    private String languagePreference = "en";
    private Double ratingAverage = 0.0;
    private Integer totalRatings = 0;
    private Double walletBalance = 0.0;
    
    @Column(updatable = false)
    private LocalDateTime createdDate = LocalDateTime.now();
    
    public enum Role {
        FARMER, BUYER, RETAILER, ADMIN, LOGISTICS_PARTNER
    }
}
