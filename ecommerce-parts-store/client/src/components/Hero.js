import React from 'react';
import '../styles/Hero.css';

function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <h1>Premium Mobile & Laptop Parts</h1>
        <p>Your one-stop shop for genuine spare parts and laptops</p>
        <div className="hero-buttons">
          <button className="btn btn-primary">Shop Now</button>
          <button className="btn btn-secondary">Get Quote</button>
        </div>
      </div>
      <div className="hero-image">
        <div className="hero-placeholder">📱💻</div>
      </div>
    </section>
  );
}

export default Hero;
