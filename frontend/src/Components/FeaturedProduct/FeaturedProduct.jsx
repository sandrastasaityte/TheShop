import React, { useState } from "react";
import { useCart } from "../Context/CartContext";
import { useWishlist } from "../Context/WishListContext";
import Sorter from "../Sorter/Sorter";
import "./FeaturedProduct.css";

import { FaHeart } from "react-icons/fa"; // Heart icon

import product_01 from "../../assets/product_01.jpg";
import product_02 from "../../assets/product_02.jpg";
import product_03 from "../../assets/product_03.jpg";
import product_04 from "../../assets/product_04.jpg";
import product_05 from "../../assets/product_05.jpg";
import product_06 from "../../assets/product_06.jpg";
import product_07 from "../../assets/product_07.jpg";
import product_08 from "../../assets/product_08.jpg";
import product_09 from "../../assets/product_09.png";
import product_10 from "../../assets/product_10.jpg";
import product_11 from "../../assets/product_11.jpg";
import product_01b from "../../assets/product_01b.jpg";
import product_02b from "../../assets/product_02b.jpg";
import product_03b from "../../assets/product_03b.jpg";
import product_04b from "../../assets/product_04b.jpg";
import product_05b from "../../assets/product_05b.jpg";
import product_06b from "../../assets/product_06b.jpg";
import product_07b from "../../assets/product_07b.jpg";
import product_08b from "../../assets/product_08b.jpg";
import product_09b from "../../assets/product_09b.png";
import product_10b from "../../assets/product_10b.jpg";
import product_11b from "../../assets/product_11b.jpg";


const products = [
  { id: 1, category: "Sweater", images: [product_01, product_01b], title: "Sweater Tosca", before: 62, current: 45 },
  { id: 2, category: "Jacket", images: [product_02, product_02b], title: "Jacket Blue", before: 72, current: 55 },
  { id: 3, category: "Coat", images: [product_03, product_03b], title: "Coat Gray", before: 80, current: 60 },
  { id: 4, category: "Hoodie", images: [product_04, product_04b], title: "Hoodie Black", before: 50, current: 40 },
  { id: 5, category: "Shirt", images: [product_05, product_05b], title: "Shirt White", before: 45, current: 35 },
  { id: 6, category: "Jeans", images: [product_06, product_06b], title: "Jeans Blue", before: 60, current: 48 },
  { id: 7, category: "Sneakers", images: [product_07, product_07b], title: "Sneakers Red", before: 90, current: 70 },
  { id: 8, category: "Bag", images: [product_08, product_08b], title: "Bag Brown", before: 120, current: 95 },
   { id: 9, category: "Sneakers", images: [product_09, product_09b], title: "Sneakers Red", before: 90, current: 70 },
  { id: 10, category: "Bag", images: [product_10, product_10b], title: "Bag Brown", before: 120, current: 95 },
   { id: 11, category: "Sneakers", images: [product_11, product_11b], title: "Sneakers Red", before: 90, current: 70 },
  
];


const FeaturedProduct = () => {
  const { addToCart } = useCart();
  const { addToWishlist } = useWishlist();

  const categories = ["All", "Sweater", "Jacket", "Coat", "Hoodie", "Shirt", "Jeans", "Sneakers", "Bag"];
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredProducts =
    selectedCategory === "All"
      ? products
      : products.filter((p) => p.category === selectedCategory);

  return (
    <div className="featured-products-wrapper">
      <Sorter
        categories={categories}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
      />

      <div className="featured-products-container">
        {filteredProducts.map((product) => (
          <div className="featured-product" key={product.id}>
            <div className="image-container">
              <img src={product.images[0]} alt={product.title} className="front" />
              <img src={product.images[1]} alt={product.title} className="back" />

              {/* Wishlist Icon on top */}
              <div
                className="wishlist-icon"
                onClick={() => addToWishlist(product)}
              >
                <FaHeart color="red" size={20} />
              </div>

              <div className="discount-label">25% OFF</div>
            </div>

            <h2 className="product-title">{product.title}</h2>
            <p className="price">
              <span className="before">${product.before.toFixed(2)}</span>
              <span className="current">${product.current.toFixed(2)}</span>
            </p>

            <div className="product-buttons">
              <button
                className="add-to-cart-btn"
                onClick={() => addToCart({ ...product, quantity: 1 })}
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

export default FeaturedProduct;
