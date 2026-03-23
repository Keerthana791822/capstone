package com.farm.farmdirect.controller;

import com.farm.farmdirect.entity.*;
import com.farm.farmdirect.service.AuctionService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.*;

@RestController
@RequestMapping("/api/auctions")
@RequiredArgsConstructor
public class AuctionController {
    private final AuctionService auctionService;
    
    @PostMapping
    public ResponseEntity<Auction> createAuction(@RequestBody Auction auction) {
        return ResponseEntity.ok(auctionService.createAuction(auction));
    }
    
    @PostMapping("/{auctionId}/bid")
    public ResponseEntity<Bid> placeBid(
            @PathVariable Long auctionId,
            @RequestParam Long bidderId,
            @RequestParam Double amount) {
        return ResponseEntity.ok(auctionService.placeBid(auctionId, bidderId, amount));
    }
    
    @GetMapping("/live")
    public ResponseEntity<List<Auction>> getLiveAuctions() {
        return ResponseEntity.ok(auctionService.getLiveAuctions());
    }
    
    @GetMapping("/scheduled")
    public ResponseEntity<List<Auction>> getScheduledAuctions() {
        return ResponseEntity.ok(auctionService.getScheduledAuctions());
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<Auction> getAuctionById(@PathVariable Long id) {
        return ResponseEntity.ok(auctionService.getAuctionById(id));
    }
    
    @GetMapping("/{auctionId}/bids")
    public ResponseEntity<List<Bid>> getAuctionBids(@PathVariable Long auctionId) {
        return ResponseEntity.ok(auctionService.getAuctionBids(auctionId));
    }
}
