import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Home.css';

const Home = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  return (
    <div className="home-container">
      <section className="hero-section fade-in">
        <div className="hero-content">
          <h1 className="hero-title">
            <span className="hero-icon">🌾</span>
            Welcome to FarmDirect
          </h1>
          <p className="hero-subtitle">
            Connecting Farmers Directly with Buyers
          </p>
          <p className="hero-description">
            Experience the future of agriculture marketplace with AI-powered grading,
            price prediction, and live auctions. Empowering farmers and ensuring
            quality for buyers.
          </p>
          
          {!user ? (
            <div className="hero-actions">
              <button 
                className="btn btn-primary btn-large"
                onClick={() => navigate('/register')}
              >
                Get Started
              </button>
              <button 
                className="btn btn-outline btn-large"
                onClick={() => navigate('/login')}
              >
                Login
              </button>
            </div>
          ) : (
            <button 
              className="btn btn-primary btn-large"
              onClick={() => navigate('/dashboard')}
            >
              Go to Dashboard
            </button>
          )}
        </div>
        
        <div className="hero-image">
          <div className="floating-card card-1">🌾</div>
          <div className="floating-card card-2">🚜</div>
          <div className="floating-card card-3">🥕</div>
          <div className="floating-card card-4">🌽</div>
        </div>
      </section>

      <section className="features-section">
        <h2 className="section-title">Why Choose FarmDirect?</h2>
        
        <div className="features-grid">
          <div className="feature-card fade-in">
            <div className="feature-icon">🤖</div>
            <h3>AI-Powered Grading</h3>
            <p>
              Advanced AI technology analyzes produce quality and provides
              accurate grading with confidence scores.
            </p>
          </div>
          
          <div className="feature-card fade-in">
            <div className="feature-icon">💰</div>
            <h3>Price Prediction</h3>
            <p>
              Get real-time price predictions based on market trends,
              location, and demand patterns.
            </p>
          </div>
          
          <div className="feature-card fade-in">
            <div className="feature-icon">🔨</div>
            <h3>Live Auctions</h3>
            <p>
              Participate in daily fixed-time auctions with real-time
              bidding and instant notifications.
            </p>
          </div>
          
          <div className="feature-card fade-in">
            <div className="feature-icon">🚚</div>
            <h3>Logistics Tracking</h3>
            <p>
              Track your orders in real-time from farm to doorstep with
              integrated logistics partners.
            </p>
          </div>
          
          <div className="feature-card fade-in">
            <div className="feature-icon">🌍</div>
            <h3>Multi-Language</h3>
            <p>
              Access the platform in English, Tamil, and Hindi for
              better accessibility.
            </p>
          </div>
          
          <div className="feature-card fade-in">
            <div className="feature-icon">⭐</div>
            <h3>Rating System</h3>
            <p>
              Build trust with transparent ratings and reviews from
              verified buyers and farmers.
            </p>
          </div>
        </div>
      </section>

      <section className="roles-section">
        <h2 className="section-title">Who Can Join?</h2>
        
        <div className="roles-grid">
          <div className="role-card">
            <div className="role-icon">👨‍🌾</div>
            <h3>Farmers</h3>
            <ul>
              <li>Upload and sell produce directly</li>
              <li>Get AI-based quality grading</li>
              <li>Receive price predictions</li>
              <li>Enable auction for better prices</li>
            </ul>
          </div>
          
          <div className="role-card">
            <div className="role-icon">🛒</div>
            <h3>Buyers & Retailers</h3>
            <ul>
              <li>Browse quality-graded products</li>
              <li>Filter by grade and location</li>
              <li>Join live auctions</li>
              <li>Track deliveries in real-time</li>
            </ul>
          </div>
          
          <div className="role-card">
            <div className="role-icon">🚚</div>
            <h3>Logistics Partners</h3>
            <ul>
              <li>Manage delivery assignments</li>
              <li>Update delivery status</li>
              <li>Track earnings</li>
              <li>Build reputation</li>
            </ul>
          </div>
          
          <div className="role-card">
            <div className="role-icon">👨‍💼</div>
            <h3>Admins</h3>
            <ul>
              <li>Monitor platform activity</li>
              <li>Schedule auctions</li>
              <li>Manage disputes</li>
              <li>View analytics</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="cta-content">
          <h2>Ready to Transform Agriculture?</h2>
          <p>Join thousands of farmers and buyers on FarmDirect today</p>
          {!user && (
            <button 
              className="btn btn-secondary btn-large"
              onClick={() => navigate('/register')}
            >
              Sign Up Now
            </button>
          )}
        </div>
      </section>
    </div>
  );
};

export default Home;
