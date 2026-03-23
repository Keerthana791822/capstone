package com.farm.farmdirect.service;

import com.farm.farmdirect.entity.*;
import com.farm.farmdirect.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Service;
import java.time.LocalDateTime;
import java.util.*;

@Service
@RequiredArgsConstructor
public class AuctionService {
    private final AuctionRepository auctionRepository;
    private final BidRepository bidRepository;
    private final ProductRepository productRepository;
    private final UserRepository userRepository;
    private final OrderService orderService;
    private final NotificationService notificationService;
    private final SimpMessagingTemplate messagingTemplate;
    
    public Auction createAuction(Auction auction) {
        Product product = auction.getProduct();
        product.setStatus(Product.Status.AUCTION);
        product.setIsAuctionEnabled(true);
        productRepository.save(product);
        return auctionRepository.save(auction);
    }
    
    public Bid placeBid(Long auctionId, Long bidderId, Double amount) {
        Auction auction = auctionRepository.findById(auctionId).orElseThrow();
        User bidder = userRepository.findById(bidderId).orElseThrow();
        
        if (!auction.getStatus().equals(Auction.Status.LIVE)) {
            throw new RuntimeException("Auction is not live");
        }
        
        if (amount <= auction.getCurrentHighestBid()) {
            throw new RuntimeException("Bid must be higher than current highest bid");
        }
        
        if (auction.getHighestBidder() != null) {
            notificationService.createNotification(
                auction.getHighestBidder().getId(),
                "You have been outbid on " + auction.getProduct().getTitle(),
                "BID_OUTBID"
            );
        }
        
        auction.setCurrentHighestBid(amount);
        auction.setHighestBidder(bidder);
        auctionRepository.save(auction);
        
        Bid bid = Bid.builder()
                .auction(auction)
                .bidder(bidder)
                .amount(amount)
                .build();
        bidRepository.save(bid);
        
        messagingTemplate.convertAndSend("/topic/auction/" + auctionId, auction);
        
        return bid;
    }
    
    public List<Auction> getLiveAuctions() {
        return auctionRepository.findByStatus(Auction.Status.LIVE);
    }
    
    public List<Auction> getScheduledAuctions() {
        return auctionRepository.findByStatus(Auction.Status.SCHEDULED);
    }
    
    public Auction getAuctionById(Long id) {
        return auctionRepository.findById(id).orElseThrow();
    }
    
    public List<Bid> getAuctionBids(Long auctionId) {
        Auction auction = auctionRepository.findById(auctionId).orElseThrow();
        return bidRepository.findByAuctionOrderByBidTimeDesc(auction);
    }
    
    public void startScheduledAuctions() {
        List<Auction> scheduled = auctionRepository.findByStatus(Auction.Status.SCHEDULED);
        LocalDateTime now = LocalDateTime.now();
        
        for (Auction auction : scheduled) {
            if (auction.getStartTime().isBefore(now) || auction.getStartTime().isEqual(now)) {
                auction.setStatus(Auction.Status.LIVE);
                auctionRepository.save(auction);
                notificationService.notifyAuctionStart(auction);
            }
        }
    }
    
    public void closeExpiredAuctions() {
        List<Auction> live = auctionRepository.findByStatus(Auction.Status.LIVE);
        LocalDateTime now = LocalDateTime.now();
        
        for (Auction auction : live) {
            if (auction.getEndTime().isBefore(now)) {
                auction.setStatus(Auction.Status.CLOSED);
                auctionRepository.save(auction);
                
                if (auction.getHighestBidder() != null) {
                    orderService.createOrderFromAuction(auction);
                    notificationService.createNotification(
                        auction.getHighestBidder().getId(),
                        "You won the auction for " + auction.getProduct().getTitle(),
                        "AUCTION_WON"
                    );
                }
            }
        }
    }
}
