import React from "react";
import { useCart } from "../Context/CartContext";
import { useWishlist } from "../Context/WishListContext"; 
import "./NewArrival.css";

import product_01 from "../../assets/product_01.jpg";
import product_01b from "../../assets/product_01b.jpg";
import product_02 from "../../assets/product_02.jpg";
import product_02b from "../../assets/product_02b.jpg";
import product_03 from "../../assets/product_03.jpg";
import product_03b from "../../assets/product_03b.jpg";

const products = [
  {
    id: 1,
    images: [product_01, product_01b],
    title: "The Sweater in Tosca",
    before: 62,
    current: 45,
  },
  {
    id: 2,
    images: [product_02, product_02b],
    title: "The Jacket in Blue",
    before: 72,
    current: 55,
  },
  {
    id: 3,
    images: [product_03, product_03b],
    title: "The Coat in Gray",
    before: 80,
    current: 60,
  },
];

const NewArrival = () => {
  const { addToCart } = useCart();
  const { addToWishList } = useWishlist(); // ✅ FIXED

  // Optional placeholder functions to prevent errors
  const compareProduct = () => {};
  const viewProduct = () => {};

  return (
    <div className="new-arrival container">
      <h2 className="title">New Arrival</h2>

      <div className="products-row">
        {products.map((product) => (
          <div className="new-arrival-product" key={product.id}>
            <div className="new-image-container">
              <img
                src={product.images?.[0] || product_01}
                alt={product.title}
                className="front"
              />
              <img
                src={product.images?.[1] || product_01b}
                alt={product.title}
                className="back"
              />

              <div className="new-discount-label">25%</div>

              <div className="new-product-actions">
                <ul>
                  {/* Add to Wishlist */}
                  <li>
                    <button
                      type="button"
                      onClick={() => addToWishList(product)}
                    >
                      <i className="ri-star-line"></i>
                    </button>
                  </li>

                  {/* Compare */}
                  <li>
                    <button type="button" onClick={compareProduct}>
                      <i className="ri-refresh-line"></i>
                    </button>
                  </li>

                  {/* Quick View */}
                  <li>
                    <button type="button" onClick={viewProduct}>
                      <i className="ri-eye-line"></i>
                    </button>
                  </li>
                </ul>
              </div>
            </div>

            <h2 className="new-product-title">{product.title}</h2>

            <p className="price">
              <span className="before">${product.before.toFixed(2)}</span>
              <span className="current">${product.current.toFixed(2)}</span>
            </p>

            <div className="new-product-buttons">
              <button
                className="new-add-to-cart-btn"
                onClick={() =>
                  addToCart({
                    ...product,
                    quantity: 1,
                    image: product.images[0],
                  })
                }
              >
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default NewArrival;
