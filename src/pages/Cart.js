import React, { useContext } from 'react';
import { CartContext } from '../CartContext';

export default function Cart() {
  // Bring in the cart state and the remove function
  const { cart, removeFromCart } = useContext(CartContext);

  // Calculate the total price of all items in the cart
  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div>
      <h2>Your Shopping Cart</h2>
      
      {/* Conditional rendering based on cart contents */}
      {cart.length === 0 ? (
        <p>Your cart is empty. Go add some products!</p>
      ) : (
        <div style={{ maxWidth: '600px' }}>
          {cart.map((item, index) => (
            <div 
              key={index} 
              style={{ 
                borderBottom: '1px solid #ccc', 
                padding: '15px 0', 
                display: 'flex', 
                justifyContent: 'space-between',
                alignItems: 'center'
              }}
            >
              <span>{item.name} - ${item.price.toFixed(2)}</span>
              <button 
                onClick={() => removeFromCart(item.id)} 
                style={{ cursor: 'pointer', background: '#ff4d4d', color: 'white', border: 'none', padding: '8px 12px', borderRadius: '4px' }}
              >
                Remove
              </button>
            </div>
          ))}
          <h3 style={{ marginTop: '20px', textAlign: 'right' }}>
            Total: ${total.toFixed(2)}
          </h3>
        </div>
      )}
    </div>
  );
}