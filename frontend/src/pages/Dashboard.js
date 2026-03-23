import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { productAPI, orderAPI, auctionAPI } from '../services/api';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import './Dashboard.css';

const Dashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({});
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [auctions, setAuctions] = useState([]);

  useEffect(() => {
    loadDashboardData();
  }, [user]);

  const loadDashboardData = async () => {
    try {
      if (user.role === 'FARMER') {
        const productsRes = await productAPI.getFarmerProducts(user.userId);
        const ordersRes = await orderAPI.getFarmerOrders(user.userId);
        setProducts(productsRes.data);
        setOrders(ordersRes.data);
        
        const totalEarnings = ordersRes.data
          .filter(o => o.paymentStatus === 'PAID')
          .reduce((sum, o) => sum + o.totalPrice, 0);
        
        setStats({
          totalProducts: productsRes.data.length,
          totalOrders: ordersRes.data.length,
          totalEarnings: totalEarnings.toFixed(2),
          avgRating: user.ratingAverage || 0,
        });
      } else if (user.role === 'BUYER' || user.role === 'RETAILER') {
        const ordersRes = await orderAPI.getBuyerOrders(user.userId);
        setOrders(ordersRes.data);
        
        setStats({
          totalOrders: ordersRes.data.length,
          pendingOrders: ordersRes.data.filter(o => o.deliveryStatus === 'PROCESSING').length,
          completedOrders: ordersRes.data.filter(o => o.deliveryStatus === 'DELIVERED').length,
        });
      } else if (user.role === 'ADMIN') {
        const productsRes = await productAPI.getAll();
        const ordersRes = await orderAPI.getAll();
        const auctionsRes = await auctionAPI.getLive();
        
        setProducts(productsRes.data);
        setOrders(ordersRes.data);
        setAuctions(auctionsRes.data);
        
        const totalRevenue = ordersRes.data
          .filter(o => o.paymentStatus === 'PAID')
          .reduce((sum, o) => sum + o.totalPrice, 0);
        
        setStats({
          totalProducts: productsRes.data.length,
          totalOrders: ordersRes.data.length,
          liveAuctions: auctionsRes.data.length,
          totalRevenue: totalRevenue.toFixed(2),
        });
      } else if (user.role === 'LOGISTICS_PARTNER') {
        const ordersRes = await orderAPI.getLogisticsOrders(user.userId);
        setOrders(ordersRes.data);
        
        setStats({
          totalDeliveries: ordersRes.data.length,
          pending: ordersRes.data.filter(o => o.deliveryStatus === 'PROCESSING').length,
          shipped: ordersRes.data.filter(o => o.deliveryStatus === 'SHIPPED').length,
          delivered: ordersRes.data.filter(o => o.deliveryStatus === 'DELIVERED').length,
        });
      }
    } catch (error) {
      console.error('Error loading dashboard:', error);
    }
  };

  return (
    <div className="dashboard-container">
      <div className="dashboard-header fade-in">
        <h1>Welcome back, {user.name}! 👋</h1>
        <p className="dashboard-subtitle">Here's what's happening with your account</p>
      </div>

      <div className="stats-grid fade-in">
        {Object.entries(stats).map(([key, value]) => (
          <div key={key} className="stat-card pulse">
            <div className="stat-icon">
              {key.includes('Product') && '📦'}
              {key.includes('Order') && '🛒'}
              {key.includes('Earning') && '💰'}
              {key.includes('Revenue') && '💵'}
              {key.includes('Rating') && '⭐'}
              {key.includes('Auction') && '🔨'}
              {key.includes('Deliver') && '🚚'}
            </div>
            <div className="stat-content">
              <div className="stat-value">{value}</div>
              <div className="stat-label">{key.replace(/([A-Z])/g, ' $1').trim()}</div>
            </div>
          </div>
        ))}
      </div>

      {user.role === 'FARMER' && (
        <div className="dashboard-section fade-in">
          <h2>Recent Products</h2>
          <div className="products-list">
            {products.slice(0, 5).map(product => (
              <div key={product.id} className="product-item">
                <div className="product-info">
                  <h3>{product.title}</h3>
                  <span className={`badge badge-${product.grade?.toLowerCase()}`}>
                    Grade {product.grade}
                  </span>
                </div>
                <div className="product-price">₹{product.basePrice}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {(user.role === 'BUYER' || user.role === 'RETAILER') && (
        <div className="dashboard-section fade-in">
          <h2>Recent Orders</h2>
          <div className="orders-list">
            {orders.slice(0, 5).map(order => (
              <div key={order.id} className="order-item">
                <div className="order-info">
                  <h3>{order.product?.title}</h3>
                  <span className="order-status">{order.deliveryStatus}</span>
                </div>
                <div className="order-price">₹{order.totalPrice}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {user.role === 'ADMIN' && (
        <div className="dashboard-section fade-in">
          <h2>Platform Analytics</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={[
              { name: 'Products', value: stats.totalProducts },
              { name: 'Orders', value: stats.totalOrders },
              { name: 'Auctions', value: stats.liveAuctions },
            ]}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="value" fill="var(--primary-green)" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
