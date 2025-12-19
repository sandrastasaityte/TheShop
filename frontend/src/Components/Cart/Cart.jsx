import React from "react";
import { useCart } from "../Context/CartContext";
import { useNavigate } from "react-router-dom";
import './Cart.css';

const Cart = () => {
  const { cartItems, removeFromCart, updateCartItemQuantity } = useCart();
  const navigate = useNavigate();

  const totalCartValue = cartItems.reduce((acc, item) => {
    const price = item.current || 0;
    const quantity = item.quantity || 0;
    return acc + price * quantity;
  }, 0);

  const handlePlaceOrder = () => {
    if (cartItems.length === 0) {
      alert("Your cart is empty!");
      return;
    }
    navigate("/checkout");
  };

  return (
    <div className="cart-container">
      <h2>Your Cart</h2>

      {cartItems.length === 0 ? (
        <p className="empty-cart">No items in cart</p>
      ) : (
        <div className="cart-items-wrapper">
          {cartItems.map((item) => {
            const price = item.current || 0;
            const quantity = item.quantity || 0;
            const total = price * quantity;

            return (
              <div key={item.id} className="cart-item">
                <div className="cart-item-image">
                  <img src={item.images[0]} alt={item.title} />
                </div>

                <div className="cart-item-info">
                  <p className="cart-item-title">{item.title}</p>
                  <p>Price: ${price.toFixed(2)}</p>

                  {/* Quantity Selector */}
                  <div className="quantity-control">
                    <button
                      onClick={() =>
                        updateCartItemQuantity(item.id, Math.max(quantity - 1, 1))
                      }
                    >
                      -
                    </button>
                    <span>{quantity}</span>
                    <button
                      onClick={() =>
                        updateCartItemQuantity(item.id, quantity + 1)
                      }
                    >
                      +
                    </button>
                  </div>

                  <p>Total: ${total.toFixed(2)}</p>
                </div>

                <button className="remove-btn" onClick={() => removeFromCart(item.id)}>
                  Remove
                </button>
              </div>
            );
          })}
        </div>
      )}

      <div className="cart-footer">
        <h3>Total: ${totalCartValue.toFixed(2)}</h3>
        <button className="place-order-btn" onClick={handlePlaceOrder}>
          Proceed to Checkout
        </button>
      </div>
    </div>
  );
};

export default Cart;
