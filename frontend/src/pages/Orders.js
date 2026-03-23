import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { orderAPI } from '../services/api';
import './Orders.css';

const Orders = () => {
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);
  const [filter, setFilter] = useState('ALL');

  useEffect(() => {
    loadOrders();
  }, [user]);

  const loadOrders = async () => {
    try {
      let response;
      if (user.role === 'FARMER') {
        response = await orderAPI.getFarmerOrders(user.userId);
      } else if (user.role === 'BUYER' || user.role === 'RETAILER') {
        response = await orderAPI.getBuyerOrders(user.userId);
      } else if (user.role === 'LOGISTICS_PARTNER') {
        response = await orderAPI.getLogisticsOrders(user.userId);
      } else if (user.role === 'ADMIN') {
        response = await orderAPI.getAll();
      }
      setOrders(response.data);
    } catch (error) {
      console.error('Error loading orders:', error);
    }
  };

  const handleUpdateDelivery = async (orderId, status) => {
    try {
      await orderAPI.updateDelivery(orderId, status);
      loadOrders();
    } catch (error) {
      console.error('Error updating delivery:', error);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'PROCESSING': return '#f39c12';
      case 'SHIPPED': return '#3498db';
      case 'DELIVERED': return '#27ae60';
      default: return '#95a5a6';
    }
  };

  const filteredOrders = orders.filter(order => {
    if (filter === 'ALL') return true;
    return order.deliveryStatus === filter;
  });

  return (
    <div className="orders-container">
      <div className="orders-header fade-in">
        <h1>📦 Orders</h1>
        <div className="order-filters">
          <button 
            className={`filter-btn ${filter === 'ALL' ? 'active' : ''}`}
            onClick={() => setFilter('ALL')}
          >
            All
          </button>
          <button 
            className={`filter-btn ${filter === 'PROCESSING' ? 'active' : ''}`}
            onClick={() => setFilter('PROCESSING')}
          >
            Processing
          </button>
          <button 
            className={`filter-btn ${filter === 'SHIPPED' ? 'active' : ''}`}
            onClick={() => setFilter('SHIPPED')}
          >
            Shipped
          </button>
          <button 
            className={`filter-btn ${filter === 'DELIVERED' ? 'active' : ''}`}
            onClick={() => setFilter('DELIVERED')}
          >
            Delivered
          </button>
        </div>
      </div>

      <div className="orders-list">
        {filteredOrders.map(order => (
          <div key={order.id} className="order-card fade-in">
            <div className="order-header">
              <div className="order-id">Order #{order.id}</div>
              <div 
                className="order-status-badge"
                style={{ background: getStatusColor(order.deliveryStatus) }}
              >
                {order.deliveryStatus}
              </div>
            </div>

            <div className="order-body">
              <div className="order-product-info">
                <h3>{order.product?.title}</h3>
                <p className="order-category">{order.product?.category}</p>
              </div>

              <div className="order-details-grid">
                <div className="detail-box">
                  <div className="detail-label">Quantity</div>
                  <div className="detail-value">{order.quantity} kg</div>
                </div>
                
                <div className="detail-box">
                  <div className="detail-label">Total Price</div>
                  <div className="detail-value price">₹{order.totalPrice}</div>
                </div>
                
                <div className="detail-box">
                  <div className="detail-label">Order Type</div>
                  <div className="detail-value">{order.orderType}</div>
                </div>
                
                <div className="detail-box">
                  <div className="detail-label">Payment</div>
                  <div className="detail-value">{order.paymentStatus}</div>
                </div>
              </div>

              {user.role === 'BUYER' || user.role === 'RETAILER' ? (
                <div className="order-parties">
                  <div className="party-info">
                    <span className="party-label">Farmer:</span>
                    <span className="party-name">{order.farmer?.name}</span>
                    <span className="party-location">📍 {order.farmer?.location}</span>
                  </div>
                </div>
              ) : user.role === 'FARMER' ? (
                <div className="order-parties">
                  <div className="party-info">
                    <span className="party-label">Buyer:</span>
                    <span className="party-name">{order.buyer?.name}</span>
                    <span className="party-location">📍 {order.buyer?.location}</span>
                  </div>
                </div>
              ) : null}

              {order.logisticsPartner && (
                <div className="logistics-info">
                  <span className="logistics-icon">🚚</span>
                  <span>Logistics: {order.logisticsPartner.name}</span>
                  {order.trackingNumber && (
                    <span className="tracking-number">
                      Tracking: {order.trackingNumber}
                    </span>
                  )}
                </div>
              )}

              {user.role === 'LOGISTICS_PARTNER' && (
                <div className="logistics-actions">
                  <button 
                    className="btn btn-primary"
                    onClick={() => handleUpdateDelivery(order.id, 'SHIPPED')}
                    disabled={order.deliveryStatus !== 'PROCESSING'}
                  >
                    Mark as Shipped
                  </button>
                  <button 
                    className="btn btn-secondary"
                    onClick={() => handleUpdateDelivery(order.id, 'DELIVERED')}
                    disabled={order.deliveryStatus !== 'SHIPPED'}
                  >
                    Mark as Delivered
                  </button>
                </div>
              )}

              <div className="order-timeline">
                <div className={`timeline-step ${order.deliveryStatus === 'PROCESSING' || order.deliveryStatus === 'SHIPPED' || order.deliveryStatus === 'DELIVERED' ? 'completed' : ''}`}>
                  <div className="timeline-dot"></div>
                  <div className="timeline-label">Processing</div>
                </div>
                <div className="timeline-line"></div>
                <div className={`timeline-step ${order.deliveryStatus === 'SHIPPED' || order.deliveryStatus === 'DELIVERED' ? 'completed' : ''}`}>
                  <div className="timeline-dot"></div>
                  <div className="timeline-label">Shipped</div>
                </div>
                <div className="timeline-line"></div>
                <div className={`timeline-step ${order.deliveryStatus === 'DELIVERED' ? 'completed' : ''}`}>
                  <div className="timeline-dot"></div>
                  <div className="timeline-label">Delivered</div>
                </div>
              </div>
            </div>

            <div className="order-footer">
              <span className="order-date">
                Ordered on {new Date(order.createdDate).toLocaleDateString()}
              </span>
            </div>
          </div>
        ))}
      </div>

      {filteredOrders.length === 0 && (
        <div className="empty-state">
          <div className="empty-icon">📦</div>
          <h2>No orders found</h2>
          <p>Orders will appear here once you make a purchase</p>
        </div>
      )}
    </div>
  );
};

export default Orders;
