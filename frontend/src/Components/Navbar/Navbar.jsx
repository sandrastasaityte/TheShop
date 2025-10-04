// Navbar.jsx
import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useCart } from "../Context/CartContext";
import "./Navbar.css";

const Dropdown = ({ label, children, isOpen, toggle }) => (
  <li className={`dropdown ${isOpen ? "open" : ""}`}>
    <button className="dropdown-btn" onClick={toggle}>
      {label} <i className="ri-arrow-down-s-line"></i>
    </button>
    {isOpen && <ul className="sub-menu">{children}</ul>}
  </li>
);

const Navbar = () => {
  const location = useLocation();
  const { cartItems } = useCart();
  const [openDropdown, setOpenDropdown] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleDropdown = (menu) =>
    setOpenDropdown(openDropdown === menu ? null : menu);

  // Helper for active link highlighting
  const isActive = (path) => location.pathname === path;

  return (
    <div className="page-home">
      <div className="inner-header">
        <div className="container wide">
          <div className="wrap">
            {/* LEFT SIDE */}
            <div className="header-left">
              <div className="menu-bar">
                <button
                  className="menu-trigger"
                  onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                >
                  <i className="ri-menu-line"></i>
                </button>
              </div>
              <div className="list-inline">
                <ul>
                  <li>
                    <Link to="/account">
                      <i className="ri-user-line"></i>
                    </Link>
                  </li>
                  <li>
                    <Link to="/notifications">
                      <span className="item-floating">7</span>
                    </Link>
                  </li>
                  <li>
                    <Link to="/wishlist">
                      <i className="ri-star-line"></i>
                    </Link>
                  </li>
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
                <li className={isActive("/") ? "active" : ""}>
                  <Link to="/">Home</Link>
                </li>

                {/* Products Dropdown */}
                <Dropdown
                  label="Products"
                  isOpen={openDropdown === "products"}
                  toggle={() => handleDropdown("products")}
                >
                  <li className="nested">
                    <button
                      className="dropdown-btn"
                      onClick={() => handleDropdown("clothing")}
                    >
                      Clothing <i className="ri-arrow-right-s-line"></i>
                    </button>
                    {openDropdown === "clothing" && (
                      <ul className="nested-menu">
                        <li className={isActive("/products/tshirts") ? "active" : ""}>
                          <Link to="/products/tshirts">T-Shirts</Link>
                        </li>
                        <li className={isActive("/products/sweaters") ? "active" : ""}>
                          <Link to="/products/sweaters">Sweaters</Link>
                        </li>
                        <li className={isActive("/products/jackets") ? "active" : ""}>
                          <Link to="/products/jackets">Jackets</Link>
                        </li>
                        <li className={isActive("/products/pants") ? "active" : ""}>
                          <Link to="/products/pants">Pants</Link>
                        </li>
                      </ul>
                    )}
                  </li>
                  <li className={isActive("/products/shoes") ? "active" : ""}>
                    <Link to="/products/shoes">Shoes</Link>
                  </li>
                  <li className={isActive("/products/accessories") ? "active" : ""}>
                    <Link to="/products/accessories">Accessories</Link>
                  </li>
                </Dropdown>

                <li className={isActive("/discounts") ? "active" : ""}>
                  <Link to="/discounts">Discounts</Link>
                </li>

                {/* Special Dropdown */}
                <Dropdown
                  label="Special"
                  isOpen={openDropdown === "special"}
                  toggle={() => handleDropdown("special")}
                >
                  <li className={isActive("/brands/dolce-gabbana") ? "active" : ""}>
                    <Link to="/brands/dolce-gabbana">Dolce & Gabbana</Link>
                  </li>
                  <li className={isActive("/brands/louis-vuitton") ? "active" : ""}>
                    <Link to="/brands/louis-vuitton">Louis Vuitton</Link>
                  </li>
                  <li className={isActive("/brands/versace") ? "active" : ""}>
                    <Link to="/brands/versace">Versace</Link>
                  </li>
                  <li className={isActive("/brands/dior") ? "active" : ""}>
                    <Link to="/brands/dior">Dior</Link>
                  </li>
                </Dropdown>

                <li className={isActive("/sale") ? "active" : ""}>
                  <Link to="/sale">Sale</Link>
                </li>
              </ul>
            </nav>

            {/* RIGHT SIDE */}
            <div className="header-right">
              <div className="list-inline">
                <ul>
                  <li className="search">
                    <form className="search">
                      <input type="search" placeholder="Search products" />
                      <button type="reset">
                        <i className="ri-close-line"></i>
                      </button>
                    </form>
                  </li>
                  <li>
                    <Link to="/cart" className="cart-button">
                      <i className="ri-shopping-bag-line"></i>
                      {cartItems.length > 0 && (
                        <span className="cart-badge">{cartItems.length}</span>
                      )}
                    </Link>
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
