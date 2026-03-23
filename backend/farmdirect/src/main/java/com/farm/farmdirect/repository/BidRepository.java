package com.farm.farmdirect.repository;

import com.farm.farmdirect.entity.Bid;
import com.farm.farmdirect.entity.Auction;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface BidRepository extends JpaRepository<Bid, Long> {
    List<Bid> findByAuctionOrderByBidTimeDesc(Auction auction);
}
