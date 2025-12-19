import React, { useState } from "react";
import "./Category.css";

import product_01 from "../../assets/product_01.jpg";
import product_02 from "../../assets/product_02.jpg";
import product_03 from "../../assets/product_03.jpg";
import product_04 from "../../assets/product_04.jpg";

const categoryProducts = [
  { id: 1, title: "Blue Sweater", price: 45, size: "M", color: "tosca", brand: "Adidas", category: "Sweater", image: product_01 },
  { id: 2, title: "Red Sweater", price: 50, size: "L", color: "brown", brand: "Puma", category: "Sweater", image: product_02 },
  { id: 3, title: "Green Jacket", price: 70, size: "S", color: "ocean", brand: "Zara", category: "Jacket", image: product_03 },
  { id: 4, title: "Black Hoodie", price: 60, size: "XL", color: "black", brand: "Nike", category: "Hoodie", image: product_04 },
];

const Category = () => {
  const [selectedSizes, setSelectedSizes] = useState([]);
  const [selectedColors, setSelectedColors] = useState([]);
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [selectedPrice, setSelectedPrice] = useState(500);

  const toggleSelection = (value, list, setList) => {
    if (list.includes(value)) {
      setList(list.filter((v) => v !== value));
    } else {
      setList([...list, value]);
    }
  };

  const filteredProducts = categoryProducts.filter(
    (p) =>
      (selectedSizes.length === 0 || selectedSizes.includes(p.size)) &&
      (selectedColors.length === 0 || selectedColors.includes(p.color)) &&
      (selectedBrands.length === 0 || selectedBrands.includes(p.brand)) &&
      p.price <= selectedPrice
  );

  return (
    <div className="category-page">
      <h1>Category</h1>

      <div className="category-main">
        {/* Sidebar Filters */}
        <div className="category-sidebar-filter">
          <h3>Filters</h3>

          <div>
            <p>Size</p>
            {["S", "M", "L", "XL"].map((size) => (
              <button
                key={size}
                onClick={() => toggleSelection(size, selectedSizes, setSelectedSizes)}
              >
                {size} {selectedSizes.includes(size) ? "✓" : ""}
              </button>
            ))}
          </div>

          <div>
            <p>Color</p>
            {["tosca", "brown", "ocean", "black"].map((color) => (
              <button
                key={color}
                onClick={() => toggleSelection(color, selectedColors, setSelectedColors)}
              >
                {color} {selectedColors.includes(color) ? "✓" : ""}
              </button>
            ))}
          </div>

          <div>
            <p>Brand</p>
            {["Adidas", "Puma", "Zara", "Nike"].map((brand) => (
              <button
                key={brand}
                onClick={() => toggleSelection(brand, selectedBrands, setSelectedBrands)}
              >
                {brand} {selectedBrands.includes(brand) ? "✓" : ""}
              </button>
            ))}
          </div>

          <div>
            <p>Max Price: ${selectedPrice}</p>
            <input
              type="range"
              min="0"
              max="500"
              value={selectedPrice}
              onChange={(e) => setSelectedPrice(Number(e.target.value))}
            />
          </div>
        </div>

        {/* Product Listing */}
        <div className="category-products">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((p) => (
              <div key={p.id} className="category-product-card">
                <img src={p.image} alt={p.title} width="150" />
                <h4>{p.title}</h4>
                <p>${p.price}</p>
                <button>View Product</button>
              </div>
            ))
          ) : (
            <p>No products match filters.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Category;
