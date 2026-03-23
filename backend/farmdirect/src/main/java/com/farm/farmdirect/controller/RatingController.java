package com.farm.farmdirect.controller;

import com.farm.farmdirect.entity.Rating;
import com.farm.farmdirect.service.RatingService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.*;

@RestController
@RequestMapping("/api/ratings")
@RequiredArgsConstructor
public class RatingController {
    private final RatingService ratingService;
    
    @PostMapping
    public ResponseEntity<Rating> createRating(@RequestBody Rating rating) {
        return ResponseEntity.ok(ratingService.createRating(rating));
    }
    
    @GetMapping("/farmer/{farmerId}")
    public ResponseEntity<List<Rating>> getFarmerRatings(@PathVariable Long farmerId) {
        return ResponseEntity.ok(ratingService.getFarmerRatings(farmerId));
    }
}
