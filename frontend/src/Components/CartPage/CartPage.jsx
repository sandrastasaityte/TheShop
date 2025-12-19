import React, { useState } from "react";

const CartPage = () => {
  // Local cart state
  const [cartItems, setCartItems] = useState([
    { id: 1, title: "Blue Sweater", price: 45, quantity: 1 },
    { id: 2, title: "Red Sweater", price: 50, quantity: 2 },
  ]);

  // Remove item
  const removeFromCart = (id) => {
    setCartItems(cartItems.filter((item) => item.id !== id));
  };

  return (
    <div>
      <h2>Your Cart</h2>

      {cartItems.length === 0 ? (
        <p>No items in cart</p>
      ) : (
        <ul>
          {cartItems.map((item) => (
            <li key={item.id}>
              {item.title} - ${item.price} × {item.quantity}
              <button onClick={() => removeFromCart(item.id)}>Remove</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default CartPage;
