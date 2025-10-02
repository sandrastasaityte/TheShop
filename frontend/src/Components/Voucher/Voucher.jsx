import React from 'react';
import './Voucher.css';

const Voucher = () => {
  return (
    <div className='voucher-container'>
      <div className="voucher-wrap">
        <div className="voucher-top">
          <div className="voucher-subscribe">
            <h3>Get Your Voucher from Us</h3>
            <p className="voucher-grey-color">Enter your email below to be the first to know about new collections and product launches.</p>
            <form className="voucher-form">
              <div className="voucher-input-wrapper">
                <i className="ri-mail-line"></i>
                <input type="email" placeholder="Enter your email" required />
                <button type="submit" className="voucher-submit">
                  <i className="ri-arrow-right-line"></i>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Voucher;
