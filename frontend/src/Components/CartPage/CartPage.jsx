import React from "react";
import { useCart } from "../Context/CartContext";

export default function CartPage() {
  const { cartItems, removeFromCart } = useCart();

  return (
    <div style={{ padding: 20 }}>
      <h2>Your Cart</h2>
      {cartItems.length === 0 ? (
        <p>No items in your cart yet.</p>
      ) : (
        <ul>
          {cartItems.map((item) => (
            <li key={item.id}>
              {item.name} - ${item.price} 
              <button onClick={() => removeFromCart(item.id)}>Remove</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
