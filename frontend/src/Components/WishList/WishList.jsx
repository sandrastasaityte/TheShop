import React from "react";
import { useWishList } from "../Context/WishListContext";

export default function WishList() {
  const { wishlistItems, removeFromWishList } = useWishList();

  return (
    <div style={{ padding: 20 }}>
      <h2>Your Wishlist</h2>
      {wishlistItems.length === 0 ? (
        <p>No items in your wishlist yet.</p>
      ) : (
        <ul>
          {wishlistItems.map((item) => (
            <li key={item.id}>
              {item.name} - ${item.price} 
              <button onClick={() => removeFromWishList(item.id)}>Remove</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
