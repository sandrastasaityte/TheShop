import React from "react";
import { useCart } from "../Context/CartContext";
import "./Checkout.css";

const Checkout = () => {
  const { cartItems, addToCart, removeFromCart, updateQuantity } = useCart();

  // Handle increment/decrement
  const incrementQuantity = (item) => {
    updateQuantity(item.id, (item.quantity || 1) + 1);
  };

  const decrementQuantity = (item) => {
    updateQuantity(item.id, Math.max(1, (item.quantity || 1) - 1));
  };

  // Calculate total safely
  const cartTotal = cartItems.reduce(
    (acc, item) => acc + (item.price || 0) * (item.quantity || 1),
    0
  );

  return (
    <div className="checkout-container">
      {/* Breadcrumb */}
      <div className="checkout-breadcrumb">
        <ul>
          <li><a href="/">Home</a></li>
          <li><span>Cart</span></li>
        </ul>
      </div>

      <h1 className="checkout-title">Your Cart</h1>

      {cartItems.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <div className="checkout-content">
          <ul className="checkout-items">
            {cartItems.map((item) => (
              <li key={item.id} className="checkout-item">
                <div className="checkout-item-info">
                  <img
                    src={item.images?.[0] || "/placeholder.png"}
                    alt={item.name || "Product"}
                  />
                  <span>{item.name || "Unnamed Product"}</span>
                </div>

                <div className="checkout-item-controls">
                  <span>${item.price?.toFixed(2) || "0.00"}</span>
                  <div className="quantity-controls">
                    <button onClick={() => decrementQuantity(item)}>-</button>
                    <span>{item.quantity || 1}</span>
                    <button onClick={() => incrementQuantity(item)}>+</button>
                  </div>
                  <span>${((item.price || 0) * (item.quantity || 1)).toFixed(2)}</span>
                  <button onClick={() => removeFromCart(item.id)}>Remove</button>
                </div>
              </li>
            ))}
          </ul>

          <div className="checkout-total">
            <h3>Total: ${cartTotal.toFixed(2)}</h3>
          </div>
        </div>
      )}
    </div>
  );
};

export default Checkout;
