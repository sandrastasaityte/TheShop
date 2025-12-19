import React, { useState } from 'react';
import './Voucher.css';

const Voucher = () => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      setEmail('');
      alert("Thank you! Your voucher request has been received.");
    }
  };

  return (
    <div className='voucher-container'>
      <div className="voucher-wrapper">
        <div className="voucher-content">
          <h3 className="voucher-title">Get Your Voucher from Us</h3>
          <p className="voucher-subtitle">
            Enter your email below to be the first to know about new collections and product launches.
          </p>

          <form className="voucher-form" onSubmit={handleSubmit}>
            <div className="voucher-input-wrapper">
              <i className="ri-mail-line"></i>
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <button type="submit" className="voucher-submit">
                <i className="ri-arrow-right-line"></i>
              </button>
            </div>
          </form>

          {submitted && <p className="voucher-success">Voucher request sent!</p>}
        </div>
      </div>
    </div>
  );
};

export default Voucher;
