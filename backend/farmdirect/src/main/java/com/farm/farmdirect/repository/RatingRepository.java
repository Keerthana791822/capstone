package com.farm.farmdirect.repository;

import com.farm.farmdirect.entity.Rating;
import com.farm.farmdirect.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface RatingRepository extends JpaRepository<Rating, Long> {
    List<Rating> findByFarmer(User farmer);
}
