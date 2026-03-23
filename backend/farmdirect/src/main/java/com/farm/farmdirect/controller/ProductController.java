package com.farm.farmdirect.controller;

import com.farm.farmdirect.dto.*;
import com.farm.farmdirect.entity.Product;
import com.farm.farmdirect.service.ProductService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.*;

@RestController
@RequestMapping("/api/products")
@RequiredArgsConstructor
public class ProductController {
    private final ProductService productService;
    
    @PostMapping
    public ResponseEntity<Product> createProduct(@RequestBody Product product, @RequestParam Long farmerId) {
        return ResponseEntity.ok(productService.createProduct(product, farmerId));
    }
    
    @GetMapping
    public ResponseEntity<List<Product>> getAllProducts() {
        return ResponseEntity.ok(productService.getAllProducts());
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<Product> getProductById(@PathVariable Long id) {
        return ResponseEntity.ok(productService.getProductById(id));
    }
    
    @GetMapping("/farmer/{farmerId}")
    public ResponseEntity<List<Product>> getFarmerProducts(@PathVariable Long farmerId) {
        return ResponseEntity.ok(productService.getFarmerProducts(farmerId));
    }
    
    @GetMapping("/grade/{grade}")
    public ResponseEntity<List<Product>> getProductsByGrade(@PathVariable String grade) {
        return ResponseEntity.ok(productService.getProductsByGrade(grade));
    }
    
    @GetMapping("/category/{category}")
    public ResponseEntity<List<Product>> getProductsByCategory(@PathVariable String category) {
        return ResponseEntity.ok(productService.getProductsByCategory(category));
    }
    
    @PostMapping("/grade")
    public ResponseEntity<GradingResponse> gradeProduct(@RequestParam String imageUrl) {
        return ResponseEntity.ok(productService.gradeProduct(imageUrl));
    }
    
    @PostMapping("/predict-price")
    public ResponseEntity<PricePredictionResponse> predictPrice(
            @RequestParam String category,
            @RequestParam String location) {
        return ResponseEntity.ok(productService.predictPrice(category, location));
    }
}
