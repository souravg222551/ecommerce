import React, { useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { CartContext } from '../CartContext';

export default function ProductDetail() {
  // Extract the dynamic ID from the URL
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useContext(CartContext);

  // Mock product data for demonstration
  const product = {
    id: parseInt(id),
    name: `Premium Product ${id}`,
    price: 99.99 + parseInt(id) * 10,
    description: 'This is a high-quality product built with excellent materials. It features a sleek design and outstanding performance for everyday use.'
  };

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '20px' }}>
      <button 
        onClick={() => navigate(-1)} 
        style={{ marginBottom: '20px', padding: '5px 10px', cursor: 'pointer' }}
      >
        &larr; Back to Products
      </button>
      
      <div style={{ display: 'flex', gap: '40px' }}>
        <div style={{ width: '300px', height: '300px', background: '#ccc', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <span>Image Placeholder</span>
        </div>
        
        <div>
          <h2>{product.name}</h2>
          <h3 style={{ color: '#007bff' }}>${product.price.toFixed(2)}</h3>
          <p style={{ lineHeight: '1.6', color: '#444' }}>{product.description}</p>
          
          <button 
            onClick={() => addToCart(product)}
            style={{ 
              marginTop: '20px', 
              padding: '10px 20px', 
              background: '#28a745', 
              color: 'white', 
              border: 'none', 
              borderRadius: '5px', 
              cursor: 'pointer',
              fontWeight: 'bold'
            }}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}