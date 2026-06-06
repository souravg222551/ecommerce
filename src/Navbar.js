import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { CartContext } from './CartContext';

const Navbar = () => {
  // Access the cart array from our global state
  const { cart } = useContext(CartContext);

  return (
    <nav style={{ display: 'flex', justifyContent: 'space-between', padding: '20px', background: '#282c34', color: 'white' }}>
      <div style={{ display: 'flex', gap: '20px' }}>
        <Link to="/" style={{ color: 'white', textDecoration: 'none' }}>Home</Link>
        <Link to="/products" style={{ color: 'white', textDecoration: 'none' }}>Products</Link>
      </div>
      {/* Display the dynamic cart count */}
      <Link to="/cart" style={{ color: 'white', textDecoration: 'none', fontWeight: 'bold' }}>
        Cart ({cart.length})
      </Link>
    </nav>
  );
};

export default Navbar;