// src/Components/WishList/WishList.jsx
import React from "react";
import { useWishlist } from "../Context/WishListContext"; // ✅ lowercase 'l'
import { useCart } from "../Context/CartContext"; // for adding to cart
import "./WishList.css"; // optional CSS

const WishList = () => {
  const { wishlistItems, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();

  return (
    <div className="wishlist container">
      <h2 className="title">Your Wishlist</h2>

      {wishlistItems.length === 0 ? (
        <p>Your wishlist is empty.</p>
      ) : (
        <div className="wishlist-items">
          {wishlistItems.map((item) => (
            <div className="wishlist-item" key={item.id}>
              <img
                src={item.images?.[0]}
                alt={item.title}
                className="wishlist-img"
              />

              <div className="wishlist-info">
                <h3>{item.title}</h3>
                <p>${item.current.toFixed(2)}</p>

                <div className="wishlist-buttons">
                  <button
                    className="add-cart-btn"
                    onClick={() => addToCart({ ...item, quantity: 1 })}
                  >
                    Add to Cart
                  </button>

                  <button
                    className="remove-btn"
                    onClick={() => removeFromWishlist(item.id)}
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default WishList;
