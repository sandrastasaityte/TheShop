import React from 'react';
import { Link } from 'react-router-dom';
import './Banner.css';
import bannerImg from '../../assets/banner.png';

const Banner = ({ category = "Jacket", text = "Go get it!" }) => {
  return (
    <div className='banner'>
      <div className="banner-wrapper">
        <div className="banner-content">
          <span>Promo</span>
          <h3 className='banner-title'>
            Get ready <br /> Winter is coming..
          </h3>
          <div className="banner-button">
            <Link to={`/products/${category}`} className='banner-primary-btn'>
              {text}
            </Link>
          </div>
        </div>
        <div className="banner-image">
          <img src={bannerImg} alt="Banner" />
        </div>
      </div>
    </div>
  );
};

export default Banner;
