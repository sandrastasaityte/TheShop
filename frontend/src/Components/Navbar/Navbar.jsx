import React, { useState, useContext } from 'react';
import './Navbar.css';
import { CartContext } from '../Cart/CartContext';

const Navbar = ({ onCartClick }) => {
  const [openDropdown, setOpenDropdown] = useState(null);
  const { cartItems } = useContext(CartContext);

  const toggleDropdown = (menu) => {
    setOpenDropdown(openDropdown === menu ? null : menu);
  };

  return (
    <div className="page-home">
      <div className="inner-header">
        <div className="container wide">
          <div className="wrap">

            {/* LEFT SIDE */}
            <div className="header-left">
              <div className="menu-bar">
                <a href="#0" className="menu-trigger">
                  <i className="ri-menu-line"></i>
                </a>
              </div>
              <div className="list-inline">
                <ul>
                  <li><a href="#"><i className="ri-user-line"></i></a></li>
                  <li><a href="#"><span className="item-floating">7</span></a></li>
                  <li><a href="#"><i className="ri-star-line"></i></a></li>
                </ul>
              </div>
            </div>

            {/* BRANDING */}
            <div className="branding">
              <a href="#">The Shop</a>
            </div>

            {/* MAIN MENU */}
            <nav className="menu">
              <ul>
                <li><a href="#"><span>Home</span></a></li>

                {/* Products Dropdown */}
                <li
                  className="dropdown"
                  onMouseEnter={() => setOpenDropdown('products')}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <a href="#"><span>Products</span> <i className="ri-arrow-down-s-line"></i></a>
                  {openDropdown === 'products' && (
                    <ul className="sub-menu">
                      <li className="nested">
                        <a href="#">Clothing <i className="ri-arrow-right-s-line"></i></a>
                        <ul className="nested-menu">
                          <li><a href="#">T-Shirts</a></li>
                          <li><a href="#">Sweaters</a></li>
                          <li><a href="#">Jackets</a></li>
                          <li><a href="#">Pants</a></li>
                        </ul>
                      </li>
                      <li><a href="#">Shoes</a></li>
                      <li><a href="#">Accessories</a></li>
                    </ul>
                  )}
                </li>

                <li><a href="#"><span>Disc</span></a></li>

                {/* Special Dropdown */}
                <li
                  className="dropdown"
                  onMouseEnter={() => setOpenDropdown('special')}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <a href="#"><span>Special</span> <i className="ri-arrow-down-s-line"></i></a>
                  {openDropdown === 'special' && (
                    <ul className="sub-menu">
                      <li><a href="#">Dolce & Gabbana</a></li>
                      <li><a href="#">Louis Vuitton</a></li>
                      <li><a href="#">Versace</a></li>
                      <li><a href="#">Dior</a></li>
                    </ul>
                  )}
                </li>

                <li><a href="#"><span>Sale</span></a></li>
              </ul>
            </nav>

            {/* RIGHT SIDE */}
            <div className="header-right">
              <div className="list-inline">
                <ul>
                  <li className="search">
                    <form className="search">
                      <input type="search" placeholder="Search products" />
                      <button type="reset"><i className="ri-close-line"></i></button>
                    </form>
                  </li>
                  <li>
                    {/* CART ICON */}
                    <button 
                      onClick={onCartClick} 
                      style={{ background: "none", border: "none", cursor: "pointer" }}
                    >
                      <span className="item-floating">{cartItems.length}</span>
                      <i className="ri-shopping-bag-line"></i>
                    </button>
                  </li>
                </ul>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
