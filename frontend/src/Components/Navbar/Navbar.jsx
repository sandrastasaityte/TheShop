// Navbar.jsx
import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useCart } from "../Context/CartContext";
import "./Navbar.css";

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { cartItems } = useCart();

  const [openDropdown, setOpenDropdown] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [search, setSearch] = useState("");

  const handleDropdown = (menu) =>
    setOpenDropdown(openDropdown === menu ? null : menu);

  const isActive = (path) => location.pathname === path;

  const handleSearch = (e) => {
    e.preventDefault();
    if (search.trim() !== "") navigate(`/home?search=${search}`);
  };

  return (
    <nav className="navbar-menu">
      <div className="wrap">
        {/* Branding */}
        <div className="branding">
          <Link to="/">The Shop</Link>
        </div>

        {/* Mobile Menu Trigger */}
        <button
          className="menu-trigger"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          <i className="ri-menu-line"></i>
        </button>

        {/* Main Menu */}
        <ul className={`menu ${mobileMenuOpen ? "open" : ""}`}>
          <li className={isActive("/") ? "active" : ""}>
            <Link to="/">Home</Link>
          </li>

          {/* Products Dropdown */}
          <li className={`dropdown ${openDropdown === "products" ? "open" : ""}`}>
            <button
              className="dropdown-btn"
              onClick={() => handleDropdown("products")}
            >
              Products <i className="ri-arrow-down-s-line"></i>
            </button>
            <ul className="sub-menu">
              <li className={`nested ${openDropdown === "clothing" ? "open" : ""}`}>
                <button
                  className="dropdown-btn"
                  onClick={() => handleDropdown("clothing")}
                >
                  Clothing <i className="ri-arrow-right-s-line"></i>
                </button>
                <ul className="nested-menu">
                  <li className={isActive("/products/tshirts") ? "active" : ""}>
                    <Link to="/products/tshirts">T-Shirts</Link>
                  </li>
                  <li className={isActive("/products/sweaters") ? "active" : ""}>
                    <Link to="/products/sweaters">Sweaters</Link>
                  </li>
                </ul>
              </li>
              <li className={isActive("/products/shoes") ? "active" : ""}>
                <Link to="/products/shoes">Shoes</Link>
              </li>
              <li className={isActive("/products/accessories") ? "active" : ""}>
                <Link to="/products/accessories">Accessories</Link>
              </li>
            </ul>
          </li>

          <li className={isActive("/discounts") ? "active" : ""}>
            <Link to="/discounts">Discounts</Link>
          </li>

          {/* Special Dropdown */}
          <li className={`dropdown ${openDropdown === "special" ? "open" : ""}`}>
            <button
              className="dropdown-btn"
              onClick={() => handleDropdown("special")}
            >
              Special <i className="ri-arrow-down-s-line"></i>
            </button>
            <ul className="sub-menu">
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
            </ul>
          </li>

          <li className={isActive("/sale") ? "active" : ""}>
            <Link to="/sale">Sale</Link>
          </li>
        </ul>

        {/* Right Side Icons */}
        <div className="header-right">
          <ul className="list-inline">
            <li className="search">
              <form onSubmit={handleSearch} className="hidden">
                <input
                  type="search"
                  placeholder="Search products"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  required
                />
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
            <li>
              <Link to="/login" className="login-button">
                Login
              </Link>
            </li>
            <li>
              <Link to="/wishlist" className="wishlist-button">
                <i className="ri-heart-line"></i>
                {wishlistItems.length > 0 && <span>{wishlistItems.length}</span>}
              </Link>
            </li>

          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
