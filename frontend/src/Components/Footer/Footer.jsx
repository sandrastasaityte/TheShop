import React from 'react';
import './Footer.css';


const Footer = () => {
  return (
    <div className="footer-container-wrapper">
      <div className="footer-container">
        {/* Logo and Service */}
        <div className="footer-logo">
            <img src="" alt="The Shop Logo" />
            <h1 className='footer-title'>The Shopper</h1>
            <p>Specialised in all types of sweaters and hoodies.</p>
             <div className="footer-social">
            <a href="#"><i className="ri-facebook-line"></i></a>
            <a href="#"><i className="ri-instagram-line"></i></a>
            <a href="#"><i className="ri-twitter-line"></i></a>
            <a href="#"><i className="ri-linkedin-line"></i></a>
          </div>
          </div>
        <div className="footer-list-block">
          <h3 className="footer-dot-title">Service</h3>
          <ul>
            <li><a href="#">About Us</a></li>
            <li><a href="#">Careers</a></li>
            <li><a href="#">Delivery Information</a></li>
            <li><a href="#">Terms & Conditions</a></li>
            <li><a href="#">Privacy Policy</a></li>
          </ul>

          {/* Social Media */}
         
        </div>

        {/* Pages */}
        <div className="footer-list-block">
          <h3 className="footer-dot-title">Pages</h3>
          <ul>
            <li><a href="#">My Account</a></li>
            <li><a href="#">Login</a></li>
            <li><a href="#">Wish List</a></li>
            <li><a href="#">Cart</a></li>
            <li><a href="#">Checkout</a></li>
          </ul>
        </div>

        {/* Contact */}
        <div className="footer-list-block">
          <h3 className="footer-dot-title">Contact</h3>
          <div className="footer-comp-address-grey-color">
            <p>4 Coldcotes Avenue <br />Leeds, LS9 6NB</p>
            <p>
              <a href="tel:+447857290628">+44 7857 290 628</a><br />
              <a href="mailto:contact@theshop.com">contact@theshop.com</a>
            </p>
            <p>Weekdays: 6AM to 6PM</p>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} The Shopper. All Rights Reserved.</p>
      </div>
    </div>
  );
};

export default Footer;
