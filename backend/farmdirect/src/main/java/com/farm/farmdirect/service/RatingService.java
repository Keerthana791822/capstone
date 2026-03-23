package com.farm.farmdirect.service;

import com.farm.farmdirect.entity.*;
import com.farm.farmdirect.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.*;

@Service
@RequiredArgsConstructor
public class RatingService {
    private final RatingRepository ratingRepository;
    private final UserRepository userRepository;
    
    public Rating createRating(Rating rating) {
        Rating saved = ratingRepository.save(rating);
        updateFarmerRating(rating.getFarmer().getId());
        return saved;
    }
    
    private void updateFarmerRating(Long farmerId) {
        User farmer = userRepository.findById(farmerId).orElseThrow();
        List<Rating> ratings = ratingRepository.findByFarmer(farmer);
        
        if (!ratings.isEmpty()) {
            double avg = ratings.stream()
                    .mapToInt(Rating::getRating)
                    .average()
                    .orElse(0.0);
            farmer.setRatingAverage(avg);
            farmer.setTotalRatings(ratings.size());
            userRepository.save(farmer);
        }
    }
    
    public List<Rating> getFarmerRatings(Long farmerId) {
        User farmer = userRepository.findById(farmerId).orElseThrow();
        return ratingRepository.findByFarmer(farmer);
    }
}
