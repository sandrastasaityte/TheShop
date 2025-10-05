// src/Components/CartPage/CartPage.jsx
import React from "react";
import { useCart } from "../Context/CartContext";
import "./CartPage.css";
import product_01 from "../../assets/product_01.jpg";

const CartPage = () => {
  const { cartItems, removeFromCart } = useCart();

  const increaseQuantity = (id) => {
    console.log("Increase quantity for", id);
    // Implement quantity increase logic in context if needed
  };

  const decreaseQuantity = (id) => {
    console.log("Decrease quantity for", id);
    // Implement quantity decrease logic in context if needed
  };

  const totalPrice = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  return (
    <div className="cart-page">
      <h1>Your Shopping Cart</h1>
      {cartItems.length === 0 ? (
        <p className="cart-empty">Your cart is empty.</p>
      ) : (
        <>
          <ul className="cart-list">
            {cartItems.map((item) => (
              <li key={item.id} className="cart-item">
                <div className="cart-thumbnail">
                  <img src={item.image || product_01} alt={item.name} />
                </div>
                <div className="cart-details">
                  <h3>{item.name}</h3>
                  <p>Color: {item.color}</p>
                  <p>Size: {item.size}</p>
                  <p>Price: ${item.price}</p>
                  <div className="cart-quantity">
                    <button onClick={() => decreaseQuantity(item.id)}>-</button>
                    <input type="text" value={item.quantity} readOnly />
                    <button onClick={() => increaseQuantity(item.id)}>+</button>
                  </div>
                  <button
                    className="remove-btn"
                    onClick={() => removeFromCart(item.id)}
                  >
                    Remove
                  </button>
                </div>
              </li>
            ))}
          </ul>

          <div className="cart-summary">
            <h2>Total: ${totalPrice.toFixed(2)}</h2>
            <button className="checkout-btn">Proceed to Checkout</button>
          </div>
        </>
      )}
    </div>
  );
};

export default CartPage;
