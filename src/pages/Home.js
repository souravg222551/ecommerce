import React from 'react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div style={{ textAlign: 'center', padding: '40px 20px' }}>
      <h1>Welcome to Our E-Commerce Store</h1>
      <p style={{ fontSize: '1.2rem', color: '#555' }}>
        Find the best deals on premium electronics and accessories.
      </p>
      
      <div style={{ marginTop: '40px' }}>
        <h2>Featured Categories</h2>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', marginTop: '20px' }}>
          <div style={{ padding: '20px', background: '#e9ecef', borderRadius: '8px', width: '200px' }}>
            <h3>Audio</h3>
          </div>
          <div style={{ padding: '20px', background: '#e9ecef', borderRadius: '8px', width: '200px' }}>
            <h3>Peripherals</h3>
          </div>
        </div>
      </div>

      <div style={{ marginTop: '40px' }}>
        <Link 
          to="/products" 
          style={{ 
            background: '#007bff', 
            color: 'white', 
            padding: '10px 20px', 
            textDecoration: 'none', 
            borderRadius: '5px',
            fontWeight: 'bold'
          }}
        >
          Shop All Products
        </Link>
      </div>
    </div>
  );
}