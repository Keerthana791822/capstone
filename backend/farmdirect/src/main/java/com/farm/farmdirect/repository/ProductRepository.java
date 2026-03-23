package com.farm.farmdirect.repository;

import com.farm.farmdirect.entity.Product;
import com.farm.farmdirect.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ProductRepository extends JpaRepository<Product, Long> {
    List<Product> findByFarmer(User farmer);
    List<Product> findByStatus(Product.Status status);
    List<Product> findByGrade(String grade);
    List<Product> findByCategory(String category);
}
