// src/Components/Navbar/Navbar.jsx
import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  const [openMenu, setOpenMenu] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);

  const handleDropdown = (menu) => {
    setOpenMenu(openMenu === menu ? null : menu);
  };

  return (
    <nav className="navbar">
      <div className="navbar-left">
        <Link to="/" className="logo">
          🛍️ The Shop
        </Link>
      </div>

      <div className={`navbar-center ${menuOpen ? "active" : ""}`}>
        <ul className="navbar-menu">
          <li>
            <Link to="/">Home</Link>
          </li>

          <li className="dropdown">
            <button onClick={() => handleDropdown("products")}>
              Products
            </button>
            {openMenu === "products" && (
              <ul className="dropdown-menu">
                <li><Link to="/products/tshirts">T-Shirts</Link></li>
                <li><Link to="/products/sweaters">Sweaters</Link></li>
                <li><Link to="/products/shoes">Shoes</Link></li>
                <li><Link to="/products/accessories">Accessories</Link></li>
              </ul>
            )}
          </li>

          <li>
            <Link to="/sale">Sale</Link>
          </li>

          <li className="dropdown">
            <button onClick={() => handleDropdown("brands")}>
              Brands
            </button>
            {openMenu === "brands" && (
              <ul className="dropdown-menu">
                <li><Link to="/brands/dolce-gabbana">Dolce & Gabbana</Link></li>
                <li><Link to="/brands/louis-vuitton">Louis Vuitton</Link></li>
                <li><Link to="/brands/versace">Versace</Link></li>
                <li><Link to="/brands/dior">Dior</Link></li>
              </ul>
            )}
          </li>

          <li>
            <Link to="/about">About</Link>
          </li>

          <li>
            <Link to="/contact">Contact</Link>
          </li>
        </ul>
      </div>

      <div className="navbar-right">
        <button>Cart</button>
        <button>Wishlist</button>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)}>
          ☰
        </button>
        <Link to="/login" className="login-btn">Login</Link>
      </div>
    </nav>
  );
};

export default Navbar;
