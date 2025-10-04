import { createContext, useContext, useState } from "react";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);

  const addToCart = (product) => {
    setCartItems([...cartItems, product]);
    setCartOpen(true); // open cart when adding
  };

  const updateQuantity = (id, newQuantity) => {
  setCartItems(cartItems.map(item =>
    item.id === id ? { ...item, quantity: Math.max(1, newQuantity) } : item
  ));
};


  const removeFromCart = (id) => {
    setCartItems(cartItems.filter(item => item.id !== id));
  };

  const toggleCart = () => setCartOpen(!cartOpen);

  return (
    <CartContext.Provider value={{ cartItems, addToCart, removeFromCart, cartOpen, toggleCart }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
