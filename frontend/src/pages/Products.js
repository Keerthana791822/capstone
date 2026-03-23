import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { productAPI, orderAPI } from '../services/api';
import { useNavigate } from 'react-router-dom';
import './Products.css';

const Products = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [filter, setFilter] = useState({ grade: '', category: '', search: '' });
  const [showAddModal, setShowAddModal] = useState(false);
  const [newProduct, setNewProduct] = useState({
    title: '',
    description: '',
    category: '',
    quantityAvailable: '',
    basePrice: '',
    currentMarketPrice: '',
    imageUrl: '',
  });

  useEffect(() => {
    loadProducts();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [filter, products]);

  const loadProducts = async () => {
    try {
      const response = await productAPI.getAll();
      setProducts(response.data);
    } catch (error) {
      console.error('Error loading products:', error);
    }
  };

  const applyFilters = () => {
    let filtered = [...products];
    
    if (filter.grade) {
      filtered = filtered.filter(p => p.grade === filter.grade);
    }
    
    if (filter.category) {
      filtered = filtered.filter(p => p.category === filter.category);
    }
    
    if (filter.search) {
      filtered = filtered.filter(p => 
        p.title.toLowerCase().includes(filter.search.toLowerCase())
      );
    }
    
    setFilteredProducts(filtered);
  };

  const handleGradeProduct = async () => {
    try {
      const response = await productAPI.gradeProduct(newProduct.imageUrl);
      setNewProduct({
        ...newProduct,
        grade: response.data.grade,
        gradingConfidence: response.data.confidence,
        defectPercentage: response.data.defectPercentage,
      });
    } catch (error) {
      console.error('Error grading product:', error);
    }
  };

  const handlePredictPrice = async () => {
    try {
      const response = await productAPI.predictPrice(newProduct.category, user.location);
      setNewProduct({
        ...newProduct,
        predictedPrice: response.data.predictedPrice,
      });
    } catch (error) {
      console.error('Error predicting price:', error);
    }
  };

  const handleAddProduct = async (e) => {
    e.preventDefault();
    try {
      await productAPI.create(newProduct, user.userId);
      setShowAddModal(false);
      loadProducts();
      setNewProduct({
        title: '',
        description: '',
        category: '',
        quantityAvailable: '',
        basePrice: '',
        currentMarketPrice: '',
        imageUrl: '',
      });
    } catch (error) {
      console.error('Error adding product:', error);
    }
  };

  const handleBuyNow = async (product) => {
    try {
      const order = {
        buyer: { id: user.userId },
        farmer: { id: product.farmer.id },
        product: { id: product.id },
        quantity: product.quantityAvailable,
        totalPrice: product.basePrice * product.quantityAvailable,
        orderType: 'DIRECT',
      };
      await orderAPI.create(order);
      alert('Order placed successfully!');
      navigate('/orders');
    } catch (error) {
      console.error('Error placing order:', error);
    }
  };

  return (
    <div className="products-container">
      <div className="products-header fade-in">
        <h1>🌾 Products Marketplace</h1>
        {user.role === 'FARMER' && (
          <button className="btn btn-primary" onClick={() => setShowAddModal(true)}>
            + Add Product
          </button>
        )}
      </div>

      <div className="filters-bar fade-in">
        <input
          type="text"
          placeholder="Search products..."
          className="search-input"
          value={filter.search}
          onChange={(e) => setFilter({ ...filter, search: e.target.value })}
        />
        
        <select
          value={filter.grade}
          onChange={(e) => setFilter({ ...filter, grade: e.target.value })}
          className="filter-select"
        >
          <option value="">All Grades</option>
          <option value="A">Grade A</option>
          <option value="B">Grade B</option>
          <option value="C">Grade C</option>
        </select>
        
        <select
          value={filter.category}
          onChange={(e) => setFilter({ ...filter, category: e.target.value })}
          className="filter-select"
        >
          <option value="">All Categories</option>
          <option value="Vegetables">Vegetables</option>
          <option value="Fruits">Fruits</option>
          <option value="Grains">Grains</option>
          <option value="Pulses">Pulses</option>
        </select>
      </div>

      <div className="products-grid">
        {filteredProducts.map(product => (
          <div key={product.id} className="product-card fade-in">
            <div className="product-image">
              {product.imageUrl ? (
                <img src={product.imageUrl} alt={product.title} />
              ) : (
                <div className="placeholder-image">🌾</div>
              )}
              {product.grade && (
                <span className={`grade-badge badge-${product.grade.toLowerCase()}`}>
                  Grade {product.grade}
                </span>
              )}
            </div>
            
            <div className="product-content">
              <h3>{product.title}</h3>
              <p className="product-description">{product.description}</p>
              
              <div className="product-details">
                <div className="detail-item">
                  <span className="detail-label">Category:</span>
                  <span className="detail-value">{product.category}</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Quantity:</span>
                  <span className="detail-value">{product.quantityAvailable} kg</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Location:</span>
                  <span className="detail-value">{product.farmer?.location}</span>
                </div>
              </div>
              
              <div className="price-section">
                <div className="price-main">₹{product.basePrice}/kg</div>
                {product.predictedPrice && (
                  <div className="price-predicted">
                    AI Predicted: ₹{product.predictedPrice}
                  </div>
                )}
              </div>
              
              {(user.role === 'BUYER' || user.role === 'RETAILER') && (
                <button 
                  className="btn btn-secondary btn-full"
                  onClick={() => handleBuyNow(product)}
                >
                  Buy Now
                </button>
              )}
              
              {product.isAuctionEnabled && (
                <button 
                  className="btn btn-outline btn-full"
                  onClick={() => navigate(`/auctions/${product.id}`)}
                >
                  Join Auction 🔨
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {showAddModal && (
        <div className="modal-overlay" onClick={() => setShowAddModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h2>Add New Product</h2>
            <form onSubmit={handleAddProduct}>
              <div className="input-group">
                <label>Title</label>
                <input
                  type="text"
                  value={newProduct.title}
                  onChange={(e) => setNewProduct({ ...newProduct, title: e.target.value })}
                  required
                />
              </div>
              
              <div className="input-group">
                <label>Description</label>
                <textarea
                  value={newProduct.description}
                  onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })}
                  required
                />
              </div>
              
              <div className="input-group">
                <label>Category</label>
                <select
                  value={newProduct.category}
                  onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value })}
                  required
                >
                  <option value="">Select Category</option>
                  <option value="Vegetables">Vegetables</option>
                  <option value="Fruits">Fruits</option>
                  <option value="Grains">Grains</option>
                  <option value="Pulses">Pulses</option>
                </select>
              </div>
              
              <div className="input-group">
                <label>Quantity (kg)</label>
                <input
                  type="number"
                  value={newProduct.quantityAvailable}
                  onChange={(e) => setNewProduct({ ...newProduct, quantityAvailable: e.target.value })}
                  required
                />
              </div>
              
              <div className="input-group">
                <label>Base Price (₹/kg)</label>
                <input
                  type="number"
                  value={newProduct.basePrice}
                  onChange={(e) => setNewProduct({ ...newProduct, basePrice: e.target.value })}
                  required
                />
              </div>
              
              <div className="input-group">
                <label>Image URL</label>
                <input
                  type="text"
                  value={newProduct.imageUrl}
                  onChange={(e) => setNewProduct({ ...newProduct, imageUrl: e.target.value })}
                />
                <button type="button" className="btn btn-outline" onClick={handleGradeProduct}>
                  🤖 AI Grade Product
                </button>
              </div>
              
              {newProduct.grade && (
                <div className="ai-results">
                  <h3>AI Grading Results</h3>
                  <p>Grade: <span className={`badge badge-${newProduct.grade.toLowerCase()}`}>{newProduct.grade}</span></p>
                  <p>Confidence: {newProduct.gradingConfidence?.toFixed(2)}%</p>
                  <p>Defect: {newProduct.defectPercentage?.toFixed(2)}%</p>
                </div>
              )}
              
              <button type="button" className="btn btn-outline" onClick={handlePredictPrice}>
                💰 AI Predict Price
              </button>
              
              {newProduct.predictedPrice && (
                <div className="ai-results">
                  <h3>AI Price Prediction</h3>
                  <p>Predicted Price: ₹{newProduct.predictedPrice?.toFixed(2)}/kg</p>
                </div>
              )}
              
              <div className="modal-actions">
                <button type="submit" className="btn btn-primary">Add Product</button>
                <button type="button" className="btn btn-outline" onClick={() => setShowAddModal(false)}>
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Products;
