import React from 'react';
import '../styles/Features.css';

function Features() {
  return (
    <section className="features">
      <div className="container">
        <h2>Why Choose Us</h2>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">✓</div>
            <h3>Genuine Parts</h3>
            <p>100% authentic mobile spare parts and laptops</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">💰</div>
            <h3>Budget Quotations</h3>
            <p>Get custom quotes based on your budget</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🚚</div>
            <h3>Fast Delivery</h3>
            <p>Quick shipping to your doorstep</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">💬</div>
            <h3>24/7 Support</h3>
            <p>Inquiries and customer support available</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Features;
