import React from 'react';
import './Brand.css';

const Brand = () => {
  return (
    <div className="brand-container"> {/* Wrap everything in one parent */}
    <div className="links">
      <div className='list-block'>
          <h3 className="dot-little">Apparel</h3>
          <ul>
              <li><a href="#">Prada</a></li>
              <li><a href="#">Gucci</a></li>
              <li><a href="#">Channel</a></li>
              <li><a href="#">Ganni</a></li>
              <li><a href="#">Zara</a></li>
          </ul>
      </div>

      <div className='list-block'>
          <h3 className="dot-little">Shoes</h3>
          <ul>
              <li><a href="#">Adidas</a></li>
              <li><a href="#">Nike</a></li>
              <li><a href="#">Puma</a></li>
              <li><a href="#">Dolce & Gabanna</a></li>
              <li><a href="#">Louis Vuitton</a></li>
          </ul>
      </div>

      <div className='list-block'>
          <h3 className="dot-little">Perfume</h3>
          <ul>
              <li><a href="#">Armani</a></li>
              <li><a href="#">Channel</a></li>
              <li><a href="#">Dior</a></li>
              <li><a href="#">Gucci</a></li>
              <li><a href="#">Hugo Boss</a></li>
          </ul>
      </div>
    </div>
    </div>
  );
}

export default Brand;
