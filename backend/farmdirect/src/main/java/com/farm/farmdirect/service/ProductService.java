package com.farm.farmdirect.service;

import com.farm.farmdirect.dto.*;
import com.farm.farmdirect.entity.*;
import com.farm.farmdirect.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.*;

@Service
@RequiredArgsConstructor
public class ProductService {
    private final ProductRepository productRepository;
    private final UserRepository userRepository;
    private final AIService aiService;
    
    public Product createProduct(Product product, Long farmerId) {
        User farmer = userRepository.findById(farmerId).orElseThrow();
        product.setFarmer(farmer);
        return productRepository.save(product);
    }
    
    public GradingResponse gradeProduct(String imageUrl) {
        return aiService.analyzeProductImage(imageUrl);
    }
    
    public PricePredictionResponse predictPrice(String category, String location) {
        return aiService.predictPrice(category, location, getCurrentSeason());
    }
    
    private String getCurrentSeason() {
        int month = java.time.LocalDate.now().getMonthValue();
        if (month >= 3 && month <= 5) return "Summer";
        if (month >= 6 && month <= 9) return "Monsoon";
        if (month >= 10 && month <= 11) return "Autumn";
        return "Winter";
    }
    
    public List<Product> getAllProducts() {
        return productRepository.findAll();
    }
    
    public List<Product> getProductsByGrade(String grade) {
        return productRepository.findByGrade(grade);
    }
    
    public List<Product> getProductsByCategory(String category) {
        return productRepository.findByCategory(category);
    }
    
    public Product getProductById(Long id) {
        return productRepository.findById(id).orElseThrow();
    }
    
    public List<Product> getFarmerProducts(Long farmerId) {
        User farmer = userRepository.findById(farmerId).orElseThrow();
        return productRepository.findByFarmer(farmer);
    }
}
