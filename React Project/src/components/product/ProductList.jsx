import { useState } from 'react';
import './ProductList.css';

const ProductList = ({ searchTerm, addToCart, removeFromCart, isInCart, cartItems }) => {
  const products = [
    { id: 1, name: 'Laptop', price:50000, image: 'https://m.media-amazon.com/images/I/61CVKTNbMQL._SL1500_.jpg' },
    { id: 2, name: 'Phone', price: 10000, image: 'https://m.media-amazon.com/images/I/71zOYPGqZhL._SL1500_.jpg', },
    { id: 3, name: 'Tablet', price:15000, image: 'https://m.media-amazon.com/images/I/61J1NUF2sKL._SL1500_.jpg' },
    { id: 4, name: 'Headphones', price: 2000, image: 'https://m.media-amazon.com/images/I/61B5hIAmvdL._AC_UY327_FMwebp_QL65_.jpg' },
    { id: 5, name: 'Mouse', price: 400, image: 'https://m.media-amazon.com/images/I/41NvyOMX-nL._SX300_SY300_QL70_FMwebp_.jpg' },
    { id: 6, name: 'Keyboard', price:1500, image: 'https://m.media-amazon.com/images/I/61219yxShTL._AC_UY327_FMwebp_QL65_.jpg' },
    { id: 7, name: 'Speaker', price: 2999, image: 'https://m.media-amazon.com/images/I/41xqrbyovFL._SX300_SY300_QL70_FMwebp_.jpg' },
    { id: 8, name: 'Charger', price: 600, image: 'https://m.media-amazon.com/images/I/31+6EBwqgAL._SY300_SX300_.jpg' },

  ];

  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="product-list-container">
      <h2 className="products-title">Products</h2>
      <div className="products-grid">
        {filteredProducts.length === 0 ? (
          <div className="no-products-message">
            <h3>Item not available</h3>
            <p>Try searching for different products like Laptop, Phone, Tablet, etc.</p>
          </div>
        ) : (
          filteredProducts.map(product => {
            const inCart = isInCart(product.id);
            const cartItem = cartItems.find(item => item.id === product.id);

            return (
              <div key={product.id} className="product-card">
                <img src={product.image} alt={product.name} className="product-image" />
                <h3 className="product-name">{product.name}</h3>
                <p className="product-price">₹{product.price}</p>
                {inCart && cartItem && (
                  <p className="cart-quantity">In cart: {cartItem.quantity}</p>
                )}
                <div className="cart-buttons">
                  {!inCart ? (
                    <button
                      onClick={() => addToCart(product)}
                      className="add-to-cart-button"
                    >
                      Add to Cart
                    </button>
                  ) : (
                    <div className="cart-controls">
                      <button
                        onClick={() => addToCart(product)}
                        className="add-more-button"
                      >
                        +
                      </button>
                      <button
                        onClick={() => removeFromCart(product.id)}
                        className="remove-button"
                      >
                        Remove
                      </button>
                    </div>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default ProductList;