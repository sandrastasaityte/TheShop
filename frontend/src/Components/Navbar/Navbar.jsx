import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  const [openDropdown, setOpenDropdown] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Toggle dropdowns on click (mobile) or hover (desktop)
  const handleDropdown = (menu) => {
    if (openDropdown === menu) {
      setOpenDropdown(null); // close if already open
    } else {
      setOpenDropdown(menu); // open the new one
    }
  };

  return (
    <div className="page-home">
      <div className="inner-header">
        <div className="container wide">
          <div className="wrap">

            {/* LEFT SIDE */}
            <div className="header-left">
              <div className="menu-bar">
                <button className="menu-trigger" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
                  <i className="ri-menu-line"></i>
                </button>
              </div>
              <div className="list-inline">
                <ul>
                  <li><Link to="/account"><i className="ri-user-line"></i></Link></li>
                  <li><Link to="/notifications"><span className="item-floating">7</span></Link></li>
                  <li><Link to="/wishlist"><i className="ri-star-line"></i></Link></li>
                </ul>
              </div>
            </div>

            {/* BRANDING */}
            <div className="branding">
              <Link to="/">The Shop</Link>
            </div>

            {/* MAIN MENU */}
            <nav className={`menu ${mobileMenuOpen ? "open" : ""}`}>
              <ul>
                <li><Link to="/"><span>Home</span></Link></li>

                {/* Products Dropdown */}
                <li className={`dropdown ${openDropdown === "products" ? "open" : ""}`}>
                  <button className="dropdown-btn" onClick={() => handleDropdown("products")}>
                    Products <i className="ri-arrow-down-s-line"></i>
                  </button>
                  <ul className="sub-menu">
                    <li className="nested">
                      <button className="dropdown-btn" onClick={() => handleDropdown("clothing")}>
                        Clothing <i className="ri-arrow-right-s-line"></i>
                      </button>
                      {openDropdown === "clothing" && (
                        <ul className="nested-menu">
                          <li><Link to="/products/tshirts">T-Shirts</Link></li>
                          <li><Link to="/products/sweaters">Sweaters</Link></li>
                          <li><Link to="/products/jackets">Jackets</Link></li>
                          <li><Link to="/products/pants">Pants</Link></li>
                        </ul>
                      )}
                    </li>
                    <li><Link to="/products/shoes">Shoes</Link></li>
                    <li><Link to="/products/accessories">Accessories</Link></li>
                  </ul>
                </li>

                <li><Link to="/discounts"><span>Disc</span></Link></li>

                {/* Special Dropdown */}
                <li className={`dropdown ${openDropdown === "special" ? "open" : ""}`}>
                  <button className="dropdown-btn" onClick={() => handleDropdown("special")}>
                    Special <i className="ri-arrow-down-s-line"></i>
                  </button>
                  <ul className="sub-menu">
                    <li><Link to="/brands/dolce-gabbana">Dolce & Gabbana</Link></li>
                    <li><Link to="/brands/louis-vuitton">Louis Vuitton</Link></li>
                    <li><Link to="/brands/versace">Versace</Link></li>
                    <li><Link to="/brands/dior">Dior</Link></li>
                  </ul>
                </li>

                <li><Link to="/sale"><span>Sale</span></Link></li>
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
                    <button className="cart-button">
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
