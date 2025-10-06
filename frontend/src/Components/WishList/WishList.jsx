
import React from "react";
import { useWishlist } from "../Context/WishlistContext";
import { Link } from "react-router-dom";

const Wishlist = () => {
  const { wishlistItems, removeFromWishlist } = useWishlist();

  if (wishlistItems.length === 0) return <p>Your wishlist is empty.</p>;

  return (
    <div className="wishlist-page">
      <h1>My Wishlist</h1>
      <ul>
        {wishlistItems.map((item) => (
          <li key={item.id}>
            <Link to={`/products/${item.id}`}>{item.name}</Link>
            <button onClick={() => removeFromWishlist(item.id)}>Remove</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Wishlist;
