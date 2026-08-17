import React, { useState, useEffect } from 'react';
import '../styles/ProductGrid.css';

function ProductGrid() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    // Fetch products from backend
    fetchProducts();
  }, [filter]);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      // const response = await fetch(`/api/products?category=${filter}`);
      // const data = await response.json();
      // setProducts(data);
      
      // Mock data for now
      setProducts([
        { id: 1, name: 'iPhone Screen', price: 50, category: 'mobile-spare-parts', image: '📱' },
        { id: 2, name: 'Battery Pack', price: 30, category: 'mobile-spare-parts', image: '🔋' },
        { id: 3, name: 'Laptop RAM', price: 80, category: 'laptop-parts', image: '💾' },
        { id: 4, name: 'Gaming Laptop', price: 899, category: 'laptop', image: '💻' },
      ]);
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="products-section">
      <div className="container">
        <h2>Featured Products</h2>
        
        <div className="filter-buttons">
          <button 
            className={filter === 'all' ? 'active' : ''}
            onClick={() => setFilter('all')}
          >
            All
          </button>
          <button 
            className={filter === 'mobile' ? 'active' : ''}
            onClick={() => setFilter('mobile-spare-parts')}
          >
            Mobile Parts
          </button>
          <button 
            className={filter === 'laptop' ? 'active' : ''}
            onClick={() => setFilter('laptop')}
          >
            Laptops
          </button>
        </div>

        {loading ? (
          <div className="loading">Loading products...</div>
        ) : (
          <div className="product-grid">
            {products.map(product => (
              <div key={product.id} className="product-card">
                <div className="product-image">{product.image}</div>
                <h3>{product.name}</h3>
                <p className="price">${product.price}</p>
                <button className="btn-add-cart">Add to Cart</button>
                <button className="btn-inquire">Make Inquiry</button>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default ProductGrid;
