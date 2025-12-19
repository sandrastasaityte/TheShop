import React, { useState, useRef, useEffect } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { FaShoppingCart, FaHeart } from "react-icons/fa";
import { useCart } from "../Context/CartContext";
import { useAuth } from "../Context/AuthContext";
import "./Navbar.css";

const Navbar = () => {
  const { cartItems } = useCart();
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [openMenu, setOpenMenu] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);

  const productsRef = useRef(null);
  const brandsRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        productsRef.current &&
        !productsRef.current.contains(event.target) &&
        brandsRef.current &&
        !brandsRef.current.contains(event.target)
      ) {
        setOpenMenu(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const toggleDropdown = (menu) => setOpenMenu(openMenu === menu ? null : menu);

  const handleLogout = () => {
    logout();
    navigate("/"); // redirect to home after logout
  };

  return (
    <nav className="navbar">
      <div className="navbar-left">
        <NavLink to="/" className="logo">
          Baltic & Co
        </NavLink>
      </div>

      <div className={`navbar-center ${menuOpen ? "active" : ""}`}>
        <ul className="navbar-menu">
          <li>
            <NavLink to="/">Home</NavLink>
          </li>

          <li className="dropdown" ref={productsRef}>
            <span onClick={() => toggleDropdown("products")}>Products</span>
            <ul
              className={`dropdown-menu ${
                openMenu === "products" ? "show" : ""
              }`}
            >
              <li>
                <NavLink to="/products/tshirts">T-Shirts</NavLink>
              </li>
              <li>
                <NavLink to="/products/sweaters">Sweaters</NavLink>
              </li>
              <li>
                <NavLink to="/products/shoes">Shoes</NavLink>
              </li>
              <li>
                <NavLink to="/products/accessories">Accessories</NavLink>
              </li>
            </ul>
          </li>

          <li>
            <NavLink to="/sale">Sale</NavLink>
          </li>

          <li className="dropdown" ref={brandsRef}>
            <span onClick={() => toggleDropdown("brands")}>Brands</span>
            <ul
              className={`dropdown-menu ${openMenu === "brands" ? "show" : ""}`}
            >
              <li>
                <NavLink to="/brands/dolce-gabbana">Dolce & Gabbana</NavLink>
              </li>
              <li>
                <NavLink to="/brands/louis-vuitton">Louis Vuitton</NavLink>
              </li>
              <li>
                <NavLink to="/brands/versace">Versace</NavLink>
              </li>
              <li>
                <NavLink to="/brands/dior">Dior</NavLink>
              </li>
            </ul>
          </li>

          <li>
            <NavLink to="/about">About</NavLink>
          </li>
          <li>
            <NavLink to="/contact">Contact</NavLink>
          </li>
        </ul>
      </div>

      <div className="navbar-right">
        {/* Cart Icon */}
        <NavLink to="/cart" className="icon-btn cart-btn">
          <FaShoppingCart size={20} />
          {cartItems.length > 0 && (
            <span className="cart-count">{cartItems.length}</span>
          )}
        </NavLink>

        {/* Wishlist Icon */}
        <NavLink to="/wishlist" className="icon-btn wishlist-btn">
          <FaHeart size={20} />
        </NavLink>

        {/* Auth buttons */}
        {user ? (
          <div className="navbar-user-wrapper">
            <div className="user-avatar">
              {user.name
                ? user.name.charAt(0).toUpperCase()
                : user.email.charAt(0).toUpperCase()}
            </div>
            <span className="navbar-user">
              {user.name ? user.name : user.email}
            </span>
            <button onClick={handleLogout} className="login-btn logout-btn">
              Logout
            </button>
          </div>
        ) : (
          <NavLink to="/auth" className="login-btn">
            Login / Signup
          </NavLink>
        )}

        {/* Mobile menu toggle */}
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)}>
          ☰
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
