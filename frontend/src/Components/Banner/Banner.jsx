import React from 'react';
import './Banner.css';
import bannerImg from '../../assets/banner.png';

const Banner = () => {
  return (
    <div className='banner'>
      <div className="banner-wrapper">
        <div className="banner-content">
          <span>Promo</span>
          <h3 className='banner-title'>
            Get ready <br /> Winter is coming..
          </h3>
          <div className="banner-button">
            <a href="#" className='banner-primary-btn'>Go get it!</a>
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
