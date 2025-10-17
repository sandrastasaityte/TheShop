// FeaturedProduct.jsx
import React from "react";
import "./FeaturedProduct.css";

import product_01 from "../../assets/product_01.jpg";
import product_01b from "../../assets/product_01b.jpg";
import product_02 from "../../assets/product_02.jpg";
import product_02b from "../../assets/product_02b.jpg";
import product_03 from "../../assets/product_03.jpg";
import product_03b from "../../assets/product_03b.jpg";
import product_04 from "../../assets/product_04.jpg";
import product_04b from "../../assets/product_04b.jpg";
import product_05 from "../../assets/product_05.jpg";
import product_05b from "../../assets/product_05b.jpg";
import product_06 from "../../assets/product_06.jpg";
import product_06b from "../../assets/product_06b.jpg";
import product_07 from "../../assets/product_07.jpg";
import product_07b from "../../assets/product_07b.jpg";
import product_08 from "../../assets/product_08.jpg";
import product_08b from "../../assets/product_08b.jpg";

const products = [
  { id: 1, images: [product_01, product_01b], title: "The Sweater in Tosca", before: "$62.00", current: "$45.00" },
  { id: 2, images: [product_02, product_02b], title: "The Jacket in Blue", before: "$72.00", current: "$55.00" },
  { id: 3, images: [product_03, product_03b], title: "The Coat in Gray", before: "$80.00", current: "$60.00" },
  { id: 4, images: [product_04, product_04b], title: "The Hoodie in Black", before: "$55.00", current: "$40.00" },
  { id: 5, images: [product_05, product_05b], title: "The Shirt in White", before: "$42.00", current: "$35.00" },
  { id: 6, images: [product_06, product_06b], title: "The Jeans in Blue", before: "$68.00", current: "$50.00" },
  { id: 7, images: [product_07, product_07b], title: "The Sneakers in Red", before: "$90.00", current: "$70.00" },
  { id: 8, images: [product_08, product_08b], title: "The Bag in Brown", before: "$120.00", current: "$95.00" },
];

const FeaturedProduct = () => {
  return (
    <div className="featured-products-container">
      {products.map((product) => (
        <div className="featured-product" key={product.id}>
          <div className="image-container">
            <img src={product.images[0]} alt={product.title} className="front" />
            <img src={product.images[1]} alt={product.title} className="back" />
            
            <div className="discount-label">25%</div>
            
            <div className="product-actions">
              <ul>
                <li><a href="#"><i className="ri-star-line"></i></a></li>
                <li><a href="#"><i className="ri-refresh-line"></i></a></li>
                <li><a href="#"><i className="ri-eye-line"></i></a></li>
              </ul>
            </div>
          </div>
          
          <h2 className="product-title">{product.title}</h2>
          <p className="price">
            <span className="before">{product.before}</span>
            <span className="current">{product.current}</span>
          </p>
          <div className="product-buttons">
            <button className="add-to-cart-btn" onClick={() => addToCart({ ...product, quantity: 1, image: product.images[0] })}>
              Add to Cart
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default FeaturedProduct;
