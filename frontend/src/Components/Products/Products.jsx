import React, { useState } from "react";
import { useParams } from "react-router-dom";
import "./Products.css";

// Demo product images
import product_01 from "../../assets/product_01.jpg";
import product_01b from "../../assets/product_01b.jpg";
import product_02 from "../../assets/product_02.jpg";
import product_06 from "../../assets/product_06.jpg";
import product_06b from "../../assets/product_06b.jpg";

// Custom materials
import material1 from "../../assets/material1.jpg";
import material2 from "../../assets/material2.jpg";
import material3 from "../../assets/material3.jpg";
import material4 from "../../assets/material4.jpg";
import material5 from "../../assets/material5.jpg";

// Demo reviews images
import ig_01 from "../../assets/ig_01.jpg";
import ig_02 from "../../assets/ig_02.jpg";
import ig_03 from "../../assets/ig_03.jpg";

const Products = () => {
  const { category } = useParams();

  const product = {
    name: `Example ${category}`,
    price: 49.99,
    discount: 10,
    description: `A premium ${category} item. Cozy and stylish.`,
    inStock: true,
    colors: ["#FF0000", "#00FF00", "#0000FF"],
    sizes: ["S", "M", "L", "XL"],
    images: [product_01, product_01b, product_06, product_06b, product_02],
    materials: [material1, material2, material3, material4, material5],
  };

  const reviews = [
    { id: 1, user: "Alice", rating: 5, comment: "Love it!", img: ig_01 },
    { id: 2, user: "Bob", rating: 4, comment: "Good quality.", img: ig_02 },
    { id: 3, user: "Charlie", rating: 5, comment: "Perfect!", img: ig_03 },
  ];

  const [mainImage, setMainImage] = useState(product.images[0]);
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);
  const [selectedSize, setSelectedSize] = useState(product.sizes[0]);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState("description");

  const discountedPrice = (product.price * (1 - product.discount / 100)).toFixed(2);

  const removeMaterial = (index) => {
    product.materials.splice(index, 1);
    setMainImage(product.images[0]); // force re-render
  };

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
            {product.images.map((img, i) => (
              <img
                key={i}
                src={img}
                alt={`thumb-${i}`}
                className={`product-thumbnail ${mainImage === img ? "active" : ""}`}
                onClick={() => setMainImage(img)}
              />
            ))}
          </div>
          <div className="product-main-image">
            <img src={mainImage} alt={product.name} />
          </div>
        </div>

        {/* Info & Tabs */}
        <div className="product-info">
          <h1>{product.name}</h1>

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

          {/* Colors */}
          <div className="product-colors">
            <span>Color:</span>
            {product.colors.map((color, i) => (
              <span
                key={i}
                className={`product-color-circle ${selectedColor === color ? "selected" : ""}`}
                style={{ backgroundColor: color }}
                onClick={() => setSelectedColor(color)}
              />
            ))}
          </div>

          {/* Sizes */}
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

          {/* Stock */}
          <div className="product-stock">
            <span>Status: </span>
            <span className={product.inStock ? "in-stock" : "out-of-stock"}>
              {product.inStock ? "In Stock" : "Out of Stock"}
            </span>
          </div>

          {/* Action Buttons (No context) */}
          <div className="product-action-buttons">
            <button className="add-to-cart" onClick={() => alert("Added to cart (demo)")}>
              Add to Cart
            </button>
            <button className="buy-now" onClick={() => alert("Buy Now (demo)")}>
              Buy Now
            </button>
          </div>

          {/* Tabs */}
          <div className="product-tabs">
            <button className={activeTab === "description" ? "active" : ""} onClick={() => setActiveTab("description")}>
              Description
            </button>
            <button className={activeTab === "materials" ? "active" : ""} onClick={() => setActiveTab("materials")}>
              Materials
            </button>
            <button className={activeTab === "reviews" ? "active" : ""} onClick={() => setActiveTab("reviews")}>
              Reviews
            </button>
          </div>

          <div className="product-tab-content">
            {activeTab === "description" && <p>{product.description}</p>}

            {activeTab === "materials" && (
              <div className="product-materials">
                {product.materials.map((mat, i) => (
                  <div key={i} className="material-item">
                    <img src={mat} alt={`material-${i}`} />
                    <button onClick={() => removeMaterial(i)}>✕</button>
                  </div>
                ))}
              </div>
            )}

            {activeTab === "reviews" && (
              <div className="reviews-tab">
                {reviews.map(r => (
                  <div key={r.id} className="review-item">
                    <div className="review-header">
                      <img className="review-user-img" src={r.img} alt={r.user} />
                      <div className="review-user-info">
                        <strong>{r.user}</strong>
                        <div className="review-stars">{"★".repeat(r.rating)}</div>
                      </div>
                    </div>
                    <p className="review-comment">{r.comment}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Products;
