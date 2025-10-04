import React, { useState } from "react";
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

// Social Icons
import { FaFacebookF, FaTwitter, FaWhatsapp } from "react-icons/fa";

const Products = () => {
  const product = {
    name: "The Sweater in Toasca",
    price: 49.99,
    discount: 10,
    description:
      "A cozy and stylish sweater perfect for autumn and winter seasons. Made from high-quality wool for comfort and warmth.",
    inStock: true,
    colors: ["#FF0000", "#00FF00", "#0000FF"],
    sizes: ["S", "M", "L", "XL"],
    images: [product_01, product_01b, product_06, product_06b, product_02],
  };

  const reviews = [
    { id: 1, user: "Alice", rating: 5, comment: "Absolutely love this sweater! Very cozy.", img: ig_01 },
    { id: 2, user: "Bob", rating: 4, comment: "Good quality but a bit tight on size M.", img: ig_02 },
    { id: 3, user: "Charlie", rating: 5, comment: "Perfect for autumn walks.", img: ig_03 },
    { id: 4, user: "Diana", rating: 4, comment: "Nice colors, fits perfectly.", img: ig_04 },
    { id: 5, user: "Ethan", rating: 5, comment: "Will buy more in other colors!", img: ig_05 },
  ];

  const [mainImage, setMainImage] = useState(product.images[0]);
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);
  const [selectedSize, setSelectedSize] = useState(product.sizes[0]);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState("details");
  const [isSharePopupOpen, setIsSharePopupOpen] = useState(false);
  const [isQuestionPopupOpen, setIsQuestionPopupOpen] = useState(false);
  const [isWishlistPopupOpen, setIsWishlistPopupOpen] = useState(false);
  const [isComparePopupOpen, setIsComparePopupOpen] = useState(false);
  const [isWriteReviewOpen, setIsWriteReviewOpen] = useState(false);
  const [reviewRating, setReviewRating] = useState(0);

  // Prevent crash if useCart() is undefined
  const { addToCart = () => {}, toggleCart = () => {} } = useCart() || {};

  const discountedPrice = (product.price * (1 - product.discount / 100)).toFixed(2);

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

          {/* Price */}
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

          {/* Color Options */}
          <div className="product-colors">
            <span>Color:</span>
            <div className="product-color-options">
              {product.colors.map((color, index) => (
                <span
                  key={index}
                  className={`product-color-circle ${selectedColor === color ? "selected" : ""}`}
                  style={{ backgroundColor: color }}
                  onClick={() => setSelectedColor(color)}
                ></span>
              ))}
            </div>
          </div>

          {/* Size Options */}
          <div className="product-sizes">
            <span>Size:</span>
            <div className="product-size-options">
              {product.sizes.map((size, index) => (
                <button
                  key={index}
                  className={`product-size-btn ${selectedSize === size ? "selected" : ""}`}
                  onClick={() => setSelectedSize(size)}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Quantity */}
          <div className="product-quantity">
            <span>Quantity:</span>
            <div className="product-quantity-controls">
              <button onClick={() => setQuantity(qty => Math.max(1, qty - 1))}>-</button>
              <input type="number" value={quantity} readOnly />
              <button onClick={() => setQuantity(qty => qty + 1)}>+</button>
            </div>
          </div>

          {/* Stock Status */}
          <div className="product-stock">
            <span>Status: </span>
            <span className={product.inStock ? "in-stock" : "out-of-stock"}>
              {product.inStock ? "In Stock" : "Out of Stock"}
            </span>
          </div>

          {/* Action Buttons */}
          <div className="product-action-buttons">
            <button
              className="add-to-cart"
              onClick={() => {
                addToCart({ ...product, quantity });
                toggleCart();
              }}
            >
              Add to Cart
            </button>
            <button
              className="buy-now"
              onClick={() => addToCart({ ...product, quantity })}
            >
              Buy Now
            </button>
          </div>

          {/* Wishlist / Compare / Share / Ask Questions */}
          <div className="product-controls">
            <ul>
              <li><button onClick={() => setIsWishlistPopupOpen(true)}>Add to Wishlist</button></li>
              <li><button onClick={() => setIsComparePopupOpen(true)}>Compare</button></li>
              <li><button onClick={() => setIsSharePopupOpen(true)}>Share</button></li>
              <li><button onClick={() => setIsQuestionPopupOpen(true)}>Ask Questions</button></li>
            </ul>
          </div>

          {/* Tabs */}
          <div className="product-tabs">
            <ul>
              <li className={activeTab === "details" ? "active" : ""} onClick={() => setActiveTab("details")}>Details</li>
              <li className={activeTab === "reviews" ? "active" : ""} onClick={() => setActiveTab("reviews")}>Reviews</li>
              <li className={activeTab === "shipping" ? "active" : ""} onClick={() => setActiveTab("shipping")}>Shipping</li>
            </ul>
          </div>

          <div className="product-tab-content">
            {activeTab === "details" && (
              <div className="product-details-tab">
                <h3>{product.name}</h3>
                <p>Stay cozy and stylish with our premium wool sweater.</p>
                <ul>
                  <li>95% Polyester, 5% Spandex</li>
                  <li>Wrap closure</li>
                  <li>Hand Wash only</li>
                </ul>
              </div>
            )}

            {activeTab === "reviews" && (
              <div className="reviews-tab">
                {reviews.map((rev) => (
                  <div key={rev.id} className="review-item">
                    <div className="review-header">
                      <img src={rev.img} alt={rev.user} className="review-user-img" />
                      <div className="review-user-info">
                        <strong>{rev.user}</strong>
                        <div className="review-rating">
                          <span className="review-stars">
                            {"★".repeat(Math.floor(rev.rating)) + "☆".repeat(5 - Math.floor(rev.rating))}
                          </span>
                          <span className="review-score">{rev.rating}/5</span>
                        </div>
                      </div>
                    </div>
                    <p className="review-comment">{rev.comment}</p>
                  </div>
                ))}
                <a
                  href="#"
                  className="write-review"
                  onClick={(e) => { e.preventDefault(); setIsWriteReviewOpen(true); }}
                >
                  Write a Review
                </a>
              </div>
            )}

            {activeTab === "shipping" && (
              <div className="product-shipping-tab">
                <p>Free shipping on orders over $100.</p>
                <p>Estimated delivery: Jan 01 - Jan 07, 2030</p>
              </div>
            )}
          </div>
        </div>

        {/* Custom Sizes */}
        <div className="product-custom">
          <h3>Our Custom Sizes</h3>
          <div className="product-custom-image">
            <img src={customSize} alt="Custom sizes guide" />
          </div>
        </div>
      </div>

      {/* Popups */}
      {/* Write Review */}
      <div className={`product-popup-review ${isWriteReviewOpen ? "active" : ""}`}>
        <div className="popup-wrap">
          <button className="close-trigger" onClick={() => setIsWriteReviewOpen(false)}>×</button>
          <h3>Write a Review</h3>
          <form onSubmit={(e) => e.preventDefault()} className="review-form">
            <input type="text" placeholder="Name" required />
            <input type="email" placeholder="Email" required />
            <div className="rating-select">
              <span>Rating:</span>
              {[1, 2, 3, 4, 5].map((r) => (
                <button
                  type="button"
                  key={r}
                  className={reviewRating === r ? "selected" : ""}
                  onClick={() => setReviewRating(r)}
                >
                  ⭐
                </button>
              ))}
            </div>
            <textarea placeholder="Your Review" required></textarea>
            <button type="submit" className="submit-btn">Submit Review</button>
          </form>
        </div>
      </div>

      {/* Question Popup */}
      <div className={`product-popup-question ${isQuestionPopupOpen ? "active" : ""}`}>
        <div className="popup-wrap">
          <button className="close-trigger" onClick={() => setIsQuestionPopupOpen(false)}>×</button>
          <h3>Ask a Question</h3>
          <form onSubmit={(e) => e.preventDefault()} className="question-form">
            <input type="text" placeholder="Name" required />
            <input type="email" placeholder="Email" required />
            <textarea placeholder="Your Question" required></textarea>
            <button type="submit" className="submit-btn">Submit</button>
          </form>
        </div>
      </div>

      {/* Wishlist Popup */}
      <div className={`popup-overlay ${isWishlistPopupOpen ? "active" : ""}`} onClick={() => setIsWishlistPopupOpen(false)}>
        <div className="popup-content" onClick={(e) => e.stopPropagation()}>
          <button className="close-trigger" onClick={() => setIsWishlistPopupOpen(false)}>×</button>
          <h3>Added to WishList</h3>
          <p>{product.name} has been added to your WishList!</p>
        </div>
      </div>

      {/* Compare Popup */}
      <div className={`popup-overlay ${isComparePopupOpen ? "active" : ""}`} onClick={() => setIsComparePopupOpen(false)}>
        <div className="popup-content" onClick={(e) => e.stopPropagation()}>
          <button className="close-trigger" onClick={() => setIsComparePopupOpen(false)}>×</button>
          <h3>Compare Products</h3>
          <p>{product.name} has been added to your comparison list!</p>
        </div>
      </div>

      {/* Share Popup */}
      <div className={`product-share-popup ${isSharePopupOpen ? "active" : ""}`}>
        <div className="product-popup-wrap">
          <button className="product-close-popup" onClick={() => setIsSharePopupOpen(false)}>×</button>
          <h3>Share this product</h3>
          <div className="product-social-icons">
            <a href={`https://www.facebook.com/sharer/sharer.php?u=${window.location.href}`} target="_blank" rel="noreferrer"><FaFacebookF /></a>
            <a href={`https://twitter.com/intent/tweet?url=${window.location.href}`} target="_blank" rel="noreferrer"><FaTwitter /></a>
            <a href={`https://api.whatsapp.com/send?text=${window.location.href}`} target="_blank" rel="noreferrer"><FaWhatsapp /></a>
          </div>
          <div className="product-copy-link">
            <input type="text" value={window.location.href} readOnly />
            <button onClick={() => navigator.clipboard.writeText(window.location.href)}>Copy</button>
          </div>
        </div>
      </div>

    </div>
  );
};

export default Products;
