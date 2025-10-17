import React, { createContext, useContext, useState } from "react";

const WishListContext = createContext();
export const useWishList = () => useContext(WishListContext);

export const WishListProvider = ({ children }) => {
  const [wishlistItems, setWishlistItems] = useState([]);

  const addToWishList = (item) => setWishlistItems((prev) => [...prev, item]);
  const removeFromWishList = (id) =>
    setWishlistItems((prev) => prev.filter((i) => i.id !== id));

  return (
    <WishListContext.Provider value={{ wishlistItems, addToWishList, removeFromWishList }}>
      {children}
    </WishListContext.Provider>
  );
};
