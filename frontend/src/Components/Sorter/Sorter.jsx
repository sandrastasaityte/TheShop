import React from 'react';
import './Sorter.css';

const Sorter = () => {
  return (
    <div className="sort-container">
      <div className="sort-wrap">
        <div className="sort-heading-list-tabs">
          <span className='grey-color'>in</span>
          <div className="sort-wrapper">
            <h3 className="sort-opt-trigger">
              <span className='sort-value'>Sweater</span>
              <i className='ri-arrow-down-s-line'></i>
            </h3>
            <ul>
              <li><a href="#" className='sort-tabbed-trigger'>Sweater</a></li>
              <li><a href="#" className='sort-tabbed-trigger'>Hoodie</a></li>
              <li><a href="#" className='sort-tabbed-trigger'>Shirt</a></li>
            </ul>
          </div>
        </div>
        <div className="sort-tabbed">
          {/* Optional: content filtered by selected sort */}
        </div>
      </div>
    </div>
  );
};

export default Sorter;
