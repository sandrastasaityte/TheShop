import React, { useState } from "react";
import { useCart } from "../Context/CartContext";
import { useNavigate } from "react-router-dom";
import './Checkout.css';

const Checkout = () => {
  const { cartItems, removeFromCart } = useCart();
  const navigate = useNavigate();

  const [billing, setBilling] = useState({
    fullName: "",
    email: "",
    address: "",
    city: "",
    postalCode: "",
    country: ""
  });

  const [paymentMethod, setPaymentMethod] = useState("creditCard");

  const totalCartValue = cartItems.reduce((acc, item) => {
    const price = item.current || 0;
    const quantity = item.quantity || 0;
    return acc + price * quantity;
  }, 0);

  const handleBillingChange = (e) => {
    setBilling({ ...billing, [e.target.name]: e.target.value });
  };

  const handlePlaceOrder = () => {
    if (cartItems.length === 0) {
      alert("Your cart is empty!");
      return;
    }
    console.log("Billing Info:", billing);
    console.log("Payment Method:", paymentMethod);
    alert("Order placed successfully!");
    navigate("/"); // redirect to home or thank-you page
  };

  return (
    <div className="checkout-container">
      <h2>Checkout</h2>

      {cartItems.length === 0 ? (
        <p className="empty-checkout">Your cart is empty.</p>
      ) : (
        <>
          {/* Cart Items */}
          <div className="checkout-items-wrapper">
            {cartItems.map((item) => {
              const price = item.current || 0;
              const quantity = item.quantity || 0;
              const total = price * quantity;

              return (
                <div key={item.id} className="checkout-item">
                  <div className="checkout-item-image">
                    <img src={item.images[0]} alt={item.title} />
                  </div>
                  <div className="checkout-item-info">
                    <p className="checkout-item-title">{item.title}</p>
                    <p>Price: ${price.toFixed(2)}</p>
                    <p>Quantity: {quantity}</p>
                    <p>Total: ${total.toFixed(2)}</p>
                  </div>
                  <button className="remove-btn" onClick={() => removeFromCart(item.id)}>Remove</button>
                </div>
              );
            })}
          </div>

          {/* Billing Form */}
          <div className="billing-section">
            <h3>Billing Information</h3>
            <form>
              <input type="text" name="fullName" placeholder="Full Name" value={billing.fullName} onChange={handleBillingChange} />
              <input type="email" name="email" placeholder="Email" value={billing.email} onChange={handleBillingChange} />
              <input type="text" name="address" placeholder="Address" value={billing.address} onChange={handleBillingChange} />
              <input type="text" name="city" placeholder="City" value={billing.city} onChange={handleBillingChange} />
              <input type="text" name="postalCode" placeholder="Postal Code" value={billing.postalCode} onChange={handleBillingChange} />
              <input type="text" name="country" placeholder="Country" value={billing.country} onChange={handleBillingChange} />
            </form>
          </div>

          {/* Payment Options */}
          <div className="payment-section">
            <h3>Payment Method</h3>
            <label><input type="radio" name="payment" value="creditCard" checked={paymentMethod==="creditCard"} onChange={e=>setPaymentMethod(e.target.value)} /> Credit Card</label>
            <label><input type="radio" name="payment" value="paypal" checked={paymentMethod==="paypal"} onChange={e=>setPaymentMethod(e.target.value)} /> PayPal</label>
            <label><input type="radio" name="payment" value="cod" checked={paymentMethod==="cod"} onChange={e=>setPaymentMethod(e.target.value)} /> Cash on Delivery</label>
          </div>

          {/* Footer */}
          <div className="checkout-footer">
            <h3>Total: ${totalCartValue.toFixed(2)}</h3>
            <button className="place-order-btn" onClick={handlePlaceOrder}>Place Order</button>
          </div>
        </>
      )}
    </div>
  );
};

export default Checkout;
