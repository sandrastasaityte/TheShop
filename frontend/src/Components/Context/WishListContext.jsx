// src/Components/Context/WishListContext.jsx
import React, { createContext, useContext, useState } from "react";

const WishListContext = createContext();

export const useWishList = () => useContext(WishListContext);

export const WishListProvider = ({ children }) => {
  const [wishlistItems, setWishlistItems] = useState([]);

  const addToWishList = (product) => {
    if (!wishlistItems.find((item) => item.id === product.id)) {
      setWishlistItems([...wishlistItems, product]);
    }
  };

  const removeFromWishList = (id) => {
    setWishlistItems(wishlistItems.filter((item) => item.id !== id));
  };

  const clearWishList = () => setWishlistItems([]);

  return (
    <WishListContext.Provider
      value={{ wishlistItems, addToWishList, removeFromWishList, clearWishList }}
    >
      {children}
    </WishListContext.Provider>
  );
};
