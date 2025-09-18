import { useState, useEffect } from 'react';
import Navbar from '../../components/navigation/Navbar';
import ProductList from '../../components/product/ProductList';
import './Home.css';

const Home = ({ onLogout, showLoginSuccess }) => {
  const [cartItems, setCartItems] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loginMessage, setLoginMessage] = useState('');

  useEffect(() => {
    if (showLoginSuccess) {
      setLoginMessage('Login successful!');
      const timer = setTimeout(() => setLoginMessage(''), 3000);
      return () => clearTimeout(timer);
    }
  }, [showLoginSuccess]);

  const addToCart = (product) => {
    setCartItems(prevItems => {
      const existingItem = prevItems.find(item => item.id === product.id);
      if (existingItem) {
        return prevItems.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        return [...prevItems, { ...product, quantity: 1 }];
      }
    });
  };

  const removeFromCart = (productId) => {
    setCartItems(prevItems => {
      const existingItem = prevItems.find(item => item.id === productId);
      if (existingItem && existingItem.quantity > 1) {
        return prevItems.map(item =>
          item.id === productId
            ? { ...item, quantity: item.quantity - 1 }
            : item
        );
      } else {
        return prevItems.filter(item => item.id !== productId);
      }
    });
  };

  const isInCart = (productId) => {
    return cartItems.some(item => item.id === productId);
  };

  const getCartCount = () => {
    return cartItems.reduce((total, item) => total + item.quantity, 0);
  };

  return (
    <div className="home-container">
      {loginMessage && (
        <div className="login-success-message">
          {loginMessage}
        </div>
      )}
      <Navbar 
        cartCount={getCartCount()} 
        searchTerm={searchTerm} 
        setSearchTerm={setSearchTerm} 
        onLogout={onLogout} 
      />
      <ProductList 
        searchTerm={searchTerm} 
        addToCart={addToCart}
        removeFromCart={removeFromCart}
        isInCart={isInCart}
        cartItems={cartItems}
      />
    </div>
  );
};

export default Home;