import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { auctionAPI } from '../services/api';
import './Auctions.css';

const Auctions = () => {
  const { user } = useAuth();
  const [liveAuctions, setLiveAuctions] = useState([]);
  const [scheduledAuctions, setScheduledAuctions] = useState([]);
  const [selectedAuction, setSelectedAuction] = useState(null);
  const [bidAmount, setBidAmount] = useState('');
  const [bids, setBids] = useState([]);

  useEffect(() => {
    loadAuctions();
    const interval = setInterval(loadAuctions, 5000);
    return () => clearInterval(interval);
  }, []);

  const loadAuctions = async () => {
    try {
      const liveRes = await auctionAPI.getLive();
      const scheduledRes = await auctionAPI.getScheduled();
      setLiveAuctions(liveRes.data);
      setScheduledAuctions(scheduledRes.data);
    } catch (error) {
      console.error('Error loading auctions:', error);
    }
  };

  const loadAuctionDetails = async (auctionId) => {
    try {
      const auctionRes = await auctionAPI.getById(auctionId);
      const bidsRes = await auctionAPI.getBids(auctionId);
      setSelectedAuction(auctionRes.data);
      setBids(bidsRes.data);
      setBidAmount((auctionRes.data.currentHighestBid || auctionRes.data.startingPrice) + 10);
    } catch (error) {
      console.error('Error loading auction details:', error);
    }
  };

  const handlePlaceBid = async () => {
    if (!selectedAuction || !bidAmount) return;
    
    try {
      await auctionAPI.placeBid(selectedAuction.id, user.userId, parseFloat(bidAmount));
      loadAuctionDetails(selectedAuction.id);
      alert('Bid placed successfully!');
    } catch (error) {
      alert(error.response?.data || 'Failed to place bid');
    }
  };

  const getTimeRemaining = (endTime) => {
    const end = new Date(endTime);
    const now = new Date();
    const diff = end - now;
    
    if (diff <= 0) return 'Ended';
    
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);
    
    return `${hours}h ${minutes}m ${seconds}s`;
  };

  return (
    <div className="auctions-container">
      <div className="auctions-header fade-in">
        <h1>🔨 Live Auctions</h1>
        <div className="auction-ticker pulse">
          {liveAuctions.length} Active Auctions
        </div>
      </div>

      <div className="auctions-section fade-in">
        <h2>Live Now</h2>
        <div className="auctions-grid">
          {liveAuctions.map(auction => (
            <div key={auction.id} className="auction-card live-auction pulse">
              <div className="auction-status">🔴 LIVE</div>
              <div className="auction-product">
                <h3>{auction.product?.title}</h3>
                <p>{auction.product?.description}</p>
              </div>
              
              <div className="auction-info">
                <div className="info-item">
                  <span className="info-label">Current Bid</span>
                  <span className="info-value highlight">
                    ₹{auction.currentHighestBid || auction.startingPrice}
                  </span>
                </div>
                
                <div className="info-item">
                  <span className="info-label">Time Remaining</span>
                  <span className="info-value timer">
                    {getTimeRemaining(auction.endTime)}
                  </span>
                </div>
                
                {auction.highestBidder && (
                  <div className="info-item">
                    <span className="info-label">Leading Bidder</span>
                    <span className="info-value">{auction.highestBidder.name}</span>
                  </div>
                )}
              </div>
              
              {(user.role === 'BUYER' || user.role === 'RETAILER') && (
                <button 
                  className="btn btn-primary btn-full"
                  onClick={() => loadAuctionDetails(auction.id)}
                >
                  Place Bid
                </button>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="auctions-section fade-in">
        <h2>Upcoming Auctions</h2>
        <div className="auctions-grid">
          {scheduledAuctions.map(auction => (
            <div key={auction.id} className="auction-card scheduled-auction">
              <div className="auction-status">⏰ SCHEDULED</div>
              <div className="auction-product">
                <h3>{auction.product?.title}</h3>
                <p>{auction.product?.description}</p>
              </div>
              
              <div className="auction-info">
                <div className="info-item">
                  <span className="info-label">Starting Price</span>
                  <span className="info-value">₹{auction.startingPrice}</span>
                </div>
                
                <div className="info-item">
                  <span className="info-label">Starts At</span>
                  <span className="info-value">
                    {new Date(auction.startTime).toLocaleString()}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {selectedAuction && (
        <div className="modal-overlay" onClick={() => setSelectedAuction(null)}>
          <div className="modal-content auction-modal" onClick={(e) => e.stopPropagation()}>
            <h2>🔨 {selectedAuction.product?.title}</h2>
            
            <div className="auction-details">
              <div className="current-bid-display">
                <div className="bid-label">Current Highest Bid</div>
                <div className="bid-amount">
                  ₹{selectedAuction.currentHighestBid || selectedAuction.startingPrice}
                </div>
                {selectedAuction.highestBidder && (
                  <div className="bid-leader">
                    Leading: {selectedAuction.highestBidder.name}
                  </div>
                )}
              </div>
              
              <div className="countdown-timer">
                <div className="timer-label">Time Remaining</div>
                <div className="timer-display">
                  {getTimeRemaining(selectedAuction.endTime)}
                </div>
              </div>
            </div>
            
            <div className="bid-input-section">
              <div className="input-group">
                <label>Your Bid Amount (₹)</label>
                <input
                  type="number"
                  value={bidAmount}
                  onChange={(e) => setBidAmount(e.target.value)}
                  min={(selectedAuction.currentHighestBid || selectedAuction.startingPrice) + 1}
                />
              </div>
              
              <button 
                className="btn btn-primary btn-full bid-button"
                onClick={handlePlaceBid}
              >
                Place Bid 🔨
              </button>
            </div>
            
            <div className="bid-history">
              <h3>Bid History</h3>
              <div className="bids-list">
                {bids.map((bid, index) => (
                  <div key={bid.id} className="bid-item">
                    <div className="bid-rank">#{index + 1}</div>
                    <div className="bid-info">
                      <div className="bid-bidder">{bid.bidder?.name}</div>
                      <div className="bid-time">
                        {new Date(bid.bidTime).toLocaleTimeString()}
                      </div>
                    </div>
                    <div className="bid-price">₹{bid.amount}</div>
                  </div>
                ))}
              </div>
            </div>
            
            <button 
              className="btn btn-outline btn-full"
              onClick={() => setSelectedAuction(null)}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Auctions;
