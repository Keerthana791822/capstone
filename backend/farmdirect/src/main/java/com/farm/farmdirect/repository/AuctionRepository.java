package com.farm.farmdirect.repository;

import com.farm.farmdirect.entity.Auction;
import com.farm.farmdirect.entity.Product;
import org.springframework.data.jpa.repository.JpaRepository;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

public interface AuctionRepository extends JpaRepository<Auction, Long> {
    List<Auction> findByStatus(Auction.Status status);
    Optional<Auction> findByProduct(Product product);
    List<Auction> findByStartTimeBetween(LocalDateTime start, LocalDateTime end);
}
