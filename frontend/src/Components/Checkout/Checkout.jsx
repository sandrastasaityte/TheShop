// src/Components/Checkout/Checkout.jsx
import React, { useState } from "react";
import { useCart } from "../Context/CartContext";
import "./Checkout.css";
import product_01 from "../../assets/product_01.jpg";
import StripeCheckout from "./StripeCheckout";

const Checkout = () => {
  const { cartItems, removeFromCart } = useCart();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    address: "",
    city: "",
    postalCode: "",
    country: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Order placed:", { formData, cartItems });
    alert("Thank you! Your order has been placed.");
    // Here you can also clear the cart in context if desired
  };

  const totalPrice = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  return (
    <div className="checkout-page">
      <h1>Checkout</h1>
      {cartItems.length === 0 ? (
        <p className="empty-cart">Your cart is empty.</p>
      ) : (
        <div className="checkout-container">
          {/* Billing & Shipping Form */}
          <form className="checkout-form" onSubmit={handleSubmit}>
            <h2>Billing & Shipping Information</h2>
            <label>
              Name
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </label>
            <label>
              Email
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </label>
            <label>
              Address
              <input
                type="text"
                name="address"
                value={formData.address}
                onChange={handleChange}
                required
              />
            </label>
            <label>
              City
              <input
                type="text"
                name="city"
                value={formData.city}
                onChange={handleChange}
                required
              />
            </label>
            <label>
              Postal Code
              <input
                type="text"
                name="postalCode"
                value={formData.postalCode}
                onChange={handleChange}
                required
              />
            </label>
            <label>
              Country
              <input
                type="text"
                name="country"
                value={formData.country}
                onChange={handleChange}
                required
              />
            </label>
            <button type="submit" className="place-order-btn">
              Place Order
            </button>
          </form>

          {/* Order Summary */}
          <div className="order-summary">
            <h2>Order Summary</h2>
            <ul className="summary-list">
              {cartItems.map((item) => (
                <li key={item.id} className="summary-item">
                  <img
                    src={item.image || product_01}
                    alt={item.name}
                    className="summary-img"
                  />
                  <div className="summary-info">
                    <p>{item.name}</p>
                    <p>
                      {item.quantity} x ${item.price.toFixed(2)}
                    </p>
                  </div>
                  <button
                    className="remove-btn"
                    onClick={() => removeFromCart(item.id)}
                  >
                    Remove
                  </button>
                </li>
              ))}
            </ul>
            <h3 className="total">Total: ${totalPrice.toFixed(2)}</h3>
            <StripeCheckout amount={totalPrice} />
          </div>
        </div>
      )}
    </div>
  );
};

export default Checkout;
