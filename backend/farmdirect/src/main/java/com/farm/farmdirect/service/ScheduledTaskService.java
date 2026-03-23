package com.farm.farmdirect.service;

import lombok.RequiredArgsConstructor;
import org.springframework.scheduling.annotation.EnableScheduling;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;

@Service
@EnableScheduling
@RequiredArgsConstructor
public class ScheduledTaskService {
    private final AuctionService auctionService;
    
    @Scheduled(fixedRate = 60000)
    public void checkAuctions() {
        auctionService.startScheduledAuctions();
        auctionService.closeExpiredAuctions();
    }
}
