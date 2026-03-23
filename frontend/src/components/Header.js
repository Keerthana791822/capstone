import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from '../utils/translations';
import './Header.css';

const Header = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [language, setLanguage] = useState(localStorage.getItem('language') || 'en');
  const t = useTranslation(language);

  useEffect(() => {
    localStorage.setItem('language', language);
  }, [language]);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="header">
      <div className="header-container">
        <div className="logo" onClick={() => navigate('/')}>
          <span className="logo-icon">🌾</span>
          <span className="logo-text">FarmDirect</span>
        </div>
        
        {user && (
          <nav className="nav">
            <button className="nav-link" onClick={() => navigate('/dashboard')}>
              {t('dashboard')}
            </button>
            <button className="nav-link" onClick={() => navigate('/products')}>
              {t('products')}
            </button>
            <button className="nav-link" onClick={() => navigate('/auctions')}>
              {t('auctions')}
            </button>
            <button className="nav-link" onClick={() => navigate('/orders')}>
              {t('orders')}
            </button>
          </nav>
        )}
        
        <div className="header-actions">
          {user && (
            <>
              <select 
                className="language-selector"
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
              >
                <option value="en">English</option>
                <option value="ta">தமிழ்</option>
                <option value="hi">हिंदी</option>
              </select>
              
              <div className="user-info">
                <span className="user-name">{user.name}</span>
                <span className="user-role">{user.role}</span>
              </div>
              
              <button className="btn btn-secondary" onClick={handleLogout}>
                {t('logout')}
              </button>
            </>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
