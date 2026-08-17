import React, { useState } from 'react';
import '../styles/Navbar.css';

function Navbar({ isLoggedIn, setIsLoggedIn }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-logo">
          <span className="logo-icon">🛒</span>
          <span className="logo-text">TechParts</span>
        </div>

        <button 
          className="mobile-menu-btn"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          ☰
        </button>

        <ul className={`nav-menu ${mobileMenuOpen ? 'active' : ''}`}>
          <li><a href="/">Home</a></li>
          <li><a href="/products">Products</a></li>
          <li><a href="/inquiries">Inquiries</a></li>
          <li><a href="/quotations">Get Quote</a></li>
          <li><a href="/cart" className="cart-link">🛒 Cart</a></li>
          {isLoggedIn ? (
            <>
              <li><a href="/profile">Profile</a></li>
              <li><a href="/orders">Orders</a></li>
              <li><button className="logout-btn">Logout</button></li>
            </>
          ) : (
            <>
              <li><a href="/login" className="auth-link">Login</a></li>
              <li><a href="/register" className="auth-link register">Register</a></li>
            </>
          )}
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
