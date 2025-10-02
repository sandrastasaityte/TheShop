import React, { useContext } from "react";
import { CartContext } from "./CartContext";

export default function Cart() {
  const { cartItems, removeFromCart, clearCart, totalAmount } = useContext(CartContext);

  if (cartItems.length === 0) {
    return <div>Your cart is empty</div>;
  }

  return (
    <div>
      <h2>Your Cart</h2>
      <ul>
        {cartItems.map((item, index) => (
          <li key={index} style={{ marginBottom: "10px" }}>
            <span>{item.name} - €{item.price / 100}</span>
            <button onClick={() => removeFromCart(item.id)} style={{ marginLeft: "10px" }}>Remove</button>
          </li>
        ))}
      </ul>
      <h3>Total: €{totalAmount / 100}</h3>
      <button onClick={clearCart}>Clear Cart</button>
    </div>
  );
}
