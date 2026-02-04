import { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();

export function useCart() {
  return useContext(CartContext);
}

export function CartProvider({ children }) {
  // Load cart from localStorage so it survives refresh
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem('mrym_cart');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('mrym_cart', JSON.stringify(cart));
  }, [cart]);

  // Add Item (Checks for duplicates)
  function addToCart(product) {
    setCart(prev => {
      // If item exists, maybe just increase quantity? 
      // For now, let's just ignore duplicates or allow multiples.
      // Let's allow simple multiples for now.
      return [...prev, product];
    });
  }

  // Remove Item (by Index to handle multiples correctly)
  function removeFromCart(indexToRemove) {
    setCart(prev => prev.filter((_, index) => index !== indexToRemove));
  }

  // Clear Cart
  function clearCart() {
    setCart([]);
  }

  // Calculate Total
  const cartTotal = cart.reduce((total, item) => {
    // Ensure price is a number (remove commas if any)
    const price = Number(String(item.price).replace(/[^0-9.-]+/g,""));
    return total + (isNaN(price) ? 0 : price);
  }, 0);

  const value = {
    cart,
    addToCart,
    removeFromCart,
    clearCart,
    cartTotal
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
}