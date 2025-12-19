import React, { useState } from "react";
import "./Sorter.css";

const Sorter = ({ categories = [], selectedCategory, setSelectedCategory }) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleSelect = (category) => {
    setSelectedCategory(category);
    setIsOpen(false);
  };

  return (
    <div className="sort-container">
      <div className="sort-wrap">
        <span className="grey-color">Category:</span>
        <div className="sort-wrapper">
          <h3
            className="sort-opt-trigger"
            onClick={() => setIsOpen(!isOpen)}
          >
            <span className="sort-value">{selectedCategory}</span>
            <i className="ri-arrow-down-s-line"></i>
          </h3>

          {isOpen && (
            <ul className="sort-options">
              {categories.map((cat, index) => (
                <li key={index}>
                  <button
                    className={`sort-tabbed-trigger ${
                      selectedCategory === cat ? "active" : ""
                    }`}
                    onClick={() => handleSelect(cat)}
                  >
                    {cat}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
};

export default Sorter;
