import React from 'react';
import './NewArrival.css';

import product_01 from '../../assets/product_01.jpg';
import product_01b from '../../assets/product_01b.jpg';
import product_02 from '../../assets/product_02.jpg';
import product_02b from '../../assets/product_02b.jpg';
import product_03 from '../../assets/product_03.jpg';
import product_03b from '../../assets/product_03b.jpg';

const products = [
  { id: 1, images: [product_01, product_01b], title: "The Sweater in Tosca", before: "$62.00", current: "$45.00" },
  { id: 2, images: [product_02, product_02b], title: "The Jacket in Blue", before: "$72.00", current: "$55.00" },
  { id: 3, images: [product_03, product_03b], title: "The Coat in Gray", before: "$80.00", current: "$60.00" },
];

const NewArrival = () => {
  return (
    <div className='new-arrival container'>
      <h2 className="title">New Arrival</h2>

      <div className="products-row">
        {products.map(product => (
          <div className="new-arrival-product" key={product.id}>
            <div className="new-image-container">
              <img src={product.images[0]} alt={product.title} className="front" />
              <img src={product.images[1]} alt={product.title} className="back" />

              <div className="new-discount-label">25%</div>

              <div className="new-product-actions">
                <ul>
                  <li><a href="#"><i className="ri-star-line"></i></a></li>
                  <li><a href="#"><i className="ri-refresh-line"></i></a></li>
                  <li><a href="#"><i className="ri-eye-line"></i></a></li>
                </ul>
              </div>
            </div>

            <h2 className="new-product-title">{product.title}</h2>
            <p className="price">
              <span className="before">{product.before}</span>
              <span className="current">{product.current}</span>
            </p>
             <div className="new-product-buttons">
            <button className="new-add-to-cart-btn" onClick={() => addToCart({ ...product, quantity: 1, image: product.images[0] })}>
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
