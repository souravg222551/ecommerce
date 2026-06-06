import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { CartContext } from '../CartContext';

const mockProducts = [
  { id: 1, name: 'Wireless Headphones', price: 99.99 },
  { id: 2, name: 'Mechanical Keyboard', price: 129.50 },
  { id: 3, name: 'Gaming Mouse', price: 59.99 }
];

export default function ProductList() {
  const { addToCart } = useContext(CartContext);

  return (
    <div>
      <h2>All Products</h2>
      <div style={{ display: 'flex', gap: '20px', marginTop: '20px' }}>
        {mockProducts.map((product) => (
          <div key={product.id} style={{ border: '1px solid #ccc', padding: '20px', borderRadius: '8px' }}>
            <h3>{product.name}</h3>
            <p>${product.price.toFixed(2)}</p>
            <button 
              onClick={() => addToCart(product)}
              style={{ marginRight: '10px', padding: '8px 12px', cursor: 'pointer' }}
            >
              Add to Cart
            </button>
            <Link to={`/product/${product.id}`}>View Details</Link>
          </div>
        ))}
      </div>
    </div>
  );
}