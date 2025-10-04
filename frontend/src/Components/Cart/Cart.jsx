import React from "react";
import { useCart } from "../Context/CartContext";
import "./Cart.css";
import product_01 from "../../assets/product_01.jpg"; // keep this if you need default product

const Cart = () => {
    const { cartItems, removeFromCart, cartOpen, toggleCart } = useCart();

    // Remove local useState for cartItems, we use context instead

    const increaseQuantity = (id) => {
        // You can handle quantity updates in context too, for now we keep local logic
        // If you want, create a function in context to update quantity
        console.log("Increase quantity for", id);
    };

    const decreaseQuantity = (id) => {
        console.log("Decrease quantity for", id);
    };

    const totalPrice = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);

    return (
        <div className={`cart-menu ${cartOpen ? "open" : ""}`}>
            <div className="cart-wrap">
                <button className="cart-close-trigger" onClick={toggleCart}>
                    <i className="ri-close-line"></i>
                </button>

                <div className="cart-scroll-outer">
                    <div className="cart-header">
                        <h2>Shopping Cart</h2>
                    </div>

                    <div className="cart-body">
                        {cartItems.length === 0 ? (
                            <p className="cart-empty">Your cart is empty.</p>
                        ) : (
                            <ul className="cart-product-list">
                                {cartItems.map(item => (
                                    <li key={item.id} className="cart-item">
                                        <div className="cart-grouping">
                                            <div className="cart-thumbnail">
                                                <img src={item.image || product_01} alt={item.name} />
                                            </div>
                                            <div className="cart-details">
                                                <h4>{item.name}</h4>
                                                <div className="cart-variants">
                                                    <span>Color: {item.color}</span>
                                                    <span>Size: {item.size}</span>
                                                </div>
                                                <div className="cart-price">${item.price}</div>
                                                <div className="cart-quantity">
                                                    <button onClick={() => decreaseQuantity(item.id)}>-</button>
                                                    <input type="text" value={item.quantity} readOnly />
                                                    <button onClick={() => increaseQuantity(item.id)}>+</button>
                                                </div>
                                                <button className="cart-item-remove" onClick={() => removeFromCart(item.id)}>
                                                    <i className="ri-close-line"></i>
                                                </button>
                                            </div>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>

                    <div className="cart-footer">
                        <h3>Total: ${totalPrice.toFixed(2)}</h3>
                        <button className="checkout-btn">Proceed to Checkout</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Cart;
