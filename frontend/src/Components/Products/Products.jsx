// src/Components/Products/Products.jsx
import React, { useState } from "react";
import { useParams } from "react-router-dom";
import "../Products/Products.css";
import { useCart } from "../Context/CartContext";

// Demo images
import product_01 from "../../assets/product_01.jpg";
import product_01b from "../../assets/product_01b.jpg";
import product_06 from "../../assets/product_06.jpg";
import product_06b from "../../assets/product_06b.jpg";
import product_02 from "../../assets/product_02.jpg";
import customSize from "../../assets/custom-size.jpg";

import ig_01 from "../../assets/ig_01.jpg";
import ig_02 from "../../assets/ig_02.jpg";
import ig_03 from "../../assets/ig_03.jpg";
import ig_04 from "../../assets/ig_04.jpg";
import ig_05 from "../../assets/ig_05.jpg";

import { FaFacebookF, FaTwitter, FaWhatsapp } from "react-icons/fa";

const Products = () => {
  const { category } = useParams(); // Read category from URL
  const { addToCart = () => {}, toggleCart = () => {} } = useCart() || {};

  const product = {
    name: `Example ${category}`, // Use category dynamically
    price: 49.99,
    discount: 10,
    description: `A premium ${category} item. Cozy and stylish.`,
    inStock: true,
    colors: ["#FF0000", "#00FF00", "#0000FF"],
    sizes: ["S", "M", "L", "XL"],
    images: [product_01, product_01b, product_06, product_06b, product_02],
  };

  const reviews = [
    { id: 1, user: "Alice", rating: 5, comment: "Love it!", img: ig_01 },
    { id: 2, user: "Bob", rating: 4, comment: "Good quality.", img: ig_02 },
    { id: 3, user: "Charlie", rating: 5, comment: "Perfect!", img: ig_03 },
    { id: 4, user: "Diana", rating: 4, comment: "Nice colors.", img: ig_04 },
    { id: 5, user: "Ethan", rating: 5, comment: "Will buy more!", img: ig_05 },
  ];

  const [mainImage, setMainImage] = useState(product.images[0]);
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);
  const [selectedSize, setSelectedSize] = useState(product.sizes[0]);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState("details");
  const [popup, setPopup] = useState({
    share: false,
    wishlist: false,
    compare: false,
    question: false,
    writeReview: false,
  });
  const [reviewRating, setReviewRating] = useState(0);

  const discountedPrice = (product.price * (1 - product.discount / 100)).toFixed(2);

  const togglePopup = (name) => setPopup({ ...popup, [name]: !popup[name] });

  return (
    <div className="product-container">
      {/* Breadcrumb */}
      <div className="product-breadcrumb">
        <ul>
          <li><a href="/">Home</a></li>
          <li><a href="/products">Products</a></li>
          <li><span>{product.name}</span></li>
        </ul>
      </div>

      <div className="product-main-section">
        {/* Images */}
        <div className="product-images">
          <div className="product-thumbnails">
            {product.images.map((img, index) => (
              <img
                key={index}
                src={img}
                alt={`thumb-${index}`}
                className={`product-thumbnail ${mainImage === img ? "active" : ""}`}
                onClick={() => setMainImage(img)}
              />
            ))}
          </div>
          <div className="product-main-image">
            <img src={mainImage} alt={product.name} />
          </div>
        </div>

        {/* Product Info */}
        <div className="product-info">
          <h1>{product.name}</h1>
          <p className="product-description">{product.description}</p>

          <div className="product-price-section">
            {product.discount > 0 ? (
              <>
                <span className="product-discounted-price">${discountedPrice}</span>
                <span className="product-original-price">${product.price.toFixed(2)}</span>
                <span className="product-discount-badge">{product.discount}% Off</span>
              </>
            ) : (
              <span className="product-discounted-price">${product.price.toFixed(2)}</span>
            )}
          </div>

          {/* Color & Size */}
          <div className="product-colors">
            <span>Color:</span>
            {product.colors.map((color, i) => (
              <span
                key={i}
                className={`product-color-circle ${selectedColor === color ? "selected" : ""}`}
                style={{ backgroundColor: color }}
                onClick={() => setSelectedColor(color)}
              ></span>
            ))}
          </div>

          <div className="product-sizes">
            <span>Size:</span>
            {product.sizes.map((size, i) => (
              <button
                key={i}
                className={`product-size-btn ${selectedSize === size ? "selected" : ""}`}
                onClick={() => setSelectedSize(size)}
              >
                {size}
              </button>
            ))}
          </div>

          {/* Quantity */}
          <div className="product-quantity">
            <span>Quantity:</span>
            <button onClick={() => setQuantity(qty => Math.max(1, qty - 1))}>-</button>
            <input type="number" value={quantity} readOnly />
            <button onClick={() => setQuantity(qty => qty + 1)}>+</button>
          </div>

          <div className="product-stock">
            <span>Status: </span>
            <span className={product.inStock ? "in-stock" : "out-of-stock"}>
              {product.inStock ? "In Stock" : "Out of Stock"}
            </span>
          </div>

          {/* Actions */}
          <div className="product-action-buttons">
            <button onClick={() => { addToCart({ ...product, quantity }); toggleCart(); }}>
              Add to Cart
            </button>
            <button onClick={() => addToCart({ ...product, quantity })}>Buy Now</button>
          </div>

          {/* Popups buttons */}
          <div className="product-controls">
            <button onClick={() => togglePopup("wishlist")}>Wishlist</button>
            <button onClick={() => togglePopup("compare")}>Compare</button>
            <button onClick={() => togglePopup("share")}>Share</button>
            <button onClick={() => togglePopup("question")}>Ask Question</button>
          </div>
        </div>

        {/* Custom Sizes */}
        <div className="product-custom">
          <h3>Custom Sizes</h3>
          <img src={customSize} alt="Custom sizes guide" />
        </div>
      </div>
    </div>
  );
};

export default Products;
