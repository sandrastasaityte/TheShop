import React, { createContext, useContext, useState } from "react";

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);

  const addToCart = (product) => {
    setCartItems((prev) => {
      const exists = prev.find((p) => p.name === product.name); // match by name or id
      if (exists) {
        return prev.map((p) =>
          p.name === product.name
            ? { ...p, quantity: (p.quantity || 1) + (product.quantity || 1) }
            : p
        );
      }
      return [...prev, { ...product, quantity: product.quantity || 1 }];
    });
  };

  const removeFromCart = (productName) => {
    setCartItems((prev) => prev.filter((p) => p.name !== productName));
  };

  const updateQuantity = (productName, qty) => {
    setCartItems((prev) =>
      prev.map((p) =>
        p.name === productName ? { ...p, quantity: Math.max(1, qty) } : p
      )
    );
  };

  return (
    <CartContext.Provider
      value={{ cartItems, addToCart, removeFromCart, updateQuantity }}
    >
      {children}
    </CartContext.Provider>
  );
};
