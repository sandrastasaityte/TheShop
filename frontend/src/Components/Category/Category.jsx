import React, { useState } from "react";
import "./Category.css";

import product_01 from "../../assets/product_01.jpg";
import product_02 from "../../assets/product_02.jpg";
import product_03 from "../../assets/product_03.jpg";
import product_04 from "../../assets/product_04.jpg";

// Sample products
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
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedPrice, setSelectedPrice] = useState(500);
  const [sortOption, setSortOption] = useState("");

  // Toggle selection for multi-select filters
  const toggleSelection = (value, list, setList) => {
    if (list.includes(value)) {
      setList(list.filter((v) => v !== value));
    } else {
      setList([...list, value]);
    }
  };

  // Filter products dynamically
  const filteredProducts = categoryProducts
    .filter(
      (p) =>
        (selectedSizes.length === 0 || selectedSizes.includes(p.size)) &&
        (selectedColors.length === 0 || selectedColors.includes(p.color)) &&
        (selectedBrands.length === 0 || selectedBrands.includes(p.brand)) &&
        (selectedCategories.length === 0 || selectedCategories.includes(p.category)) &&
        p.price <= selectedPrice
    )
    .sort((a, b) => {
      if (sortOption === "price-asc") return a.price - b.price;
      if (sortOption === "price-desc") return b.price - a.price;
      if (sortOption === "title-asc") return a.title.localeCompare(b.title);
      if (sortOption === "title-desc") return b.title.localeCompare(a.title);
      return 0;
    });

  const clearFilters = () => {
    setSelectedSizes([]);
    setSelectedColors([]);
    setSelectedBrands([]);
    setSelectedCategories([]);
    setSelectedPrice(500);
  };

  return (
    <div className="category-page">
      <div className="category-container">
        {/* Breadcrumb */}
        <div className="category-breadcrumb-list-inline">
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/products">Products</a></li>
            <li><span>Category</span></li>
          </ul>
        </div>

        {/* Heading */}
        <h1 className="category-title">Category</h1>

        {/* Filters & Products */}
        <div className="category-main">
          <div className="category-sidebar-filter">
            <h3>Filters</h3>

            {/* Size Filter */}
            <div className="category-widget">
              <p>Size</p>
              <div className="category-accord-product-size">
                {["S", "M", "L", "XL", "XXL"].map((size) => (
                  <button
                    key={size}
                    onClick={() => toggleSelection(size, selectedSizes, setSelectedSizes)}
                    className={selectedSizes.includes(size) ? "active" : ""}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Color Filter */}
            <div className="category-widget">
              <p>Color</p>
              <div className="category-accord-product-colors">
                {["tosca", "brown", "ocean", "black"].map((color) => (
                  <button
                    key={color}
                    className={`color-btn ${color} ${selectedColors.includes(color) ? "active" : ""}`}
                    onClick={() => toggleSelection(color, selectedColors, setSelectedColors)}
                  ></button>
                ))}
              </div>
            </div>

            {/* Brand Filter */}
            <div className="category-widget">
              <p>Brand</p>
              <ul>
                {["Adidas", "Puma", "Zara", "Nike"].map((brand) => (
                  <li key={brand}>
                    <button
                      className={selectedBrands.includes(brand) ? "active" : ""}
                      onClick={() => toggleSelection(brand, selectedBrands, setSelectedBrands)}
                    >
                      {brand}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Category Filter */}
            <div className="category-widget">
              <p>Category</p>
              <ul>
                {["Sweater", "Jacket", "Hoodie"].map((cat) => (
                  <li key={cat}>
                    <button
                      className={selectedCategories.includes(cat) ? "active" : ""}
                      onClick={() => toggleSelection(cat, selectedCategories, setSelectedCategories)}
                    >
                      {cat}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Price Filter */}
            <div className="category-widget">
              <p>Max Price: ${selectedPrice}</p>
              <input
                type="range"
                min="0"
                max="500"
                value={selectedPrice}
                onChange={(e) => setSelectedPrice(Number(e.target.value))}
              />
            </div>

            {/* Sorting */}
            <div className="category-widget">
              <p>Sort By</p>
              <select value={sortOption} onChange={(e) => setSortOption(e.target.value)}>
                <option value="">Default</option>
                <option value="price-asc">Price: Low → High</option>
                <option value="price-desc">Price: High → Low</option>
                <option value="title-asc">Name: A → Z</option>
                <option value="title-desc">Name: Z → A</option>
              </select>
            </div>

            {/* Clear Filters */}
            <button className="clear-filters" onClick={clearFilters}>Clear Filters</button>
          </div>

          {/* Products Grid */}
          <div className="category-products">
            {filteredProducts.length > 0 ? (
              filteredProducts.map((p) => (
                <div key={p.id} className="category-product-card">
                  <div className="product-image">
                    <img src={p.image} alt={p.title} />
                    <span className="discount-badge">{p.discount ? `${p.discount}% OFF` : ""}</span>
                  </div>
                  <h4>{p.title}</h4>
                  <p>${p.price}</p>
                  <button>Add to Cart</button>
                </div>
              ))
            ) : (
              <p>No products match your filters.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Category;
