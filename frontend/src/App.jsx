// src/App.jsx
import React from "react";
import { Routes, Route } from "react-router-dom";

// Components
import Navbar from "./Components/Navbar/Navbar";
import Slider from "./Components/Slider/Slider";
import Popular from "./Components/Popular/Popular";
import NewArrival from "./Components/NewArrival/NewArrival";
import Banner from "./Components/Banner/Banner";
import Blog from "./Components/Blog/Blog";
import Voucher from "./Components/Voucher/Voucher";
import FeaturedProduct from "./Components/FeaturedProduct/FeaturedProduct";
import Products from "./Components/Products/Products";
import Cart from "./Components/Cart/Cart";
import Checkout from "./Components/Checkout/Checkout";
import Contact from "./Components/Contact/Contact";
import About from "./Components/About/About";
import BlogPage from "./Components/Blog/BlogPage";
import Login from "./Components/Login/Login";
import Signup from "./Components/Signup/Signup";
import Auth from "./Components/Auth/Auth";
import Wishlist from "./Components/WishList/WishList";
import Footer from "./Components/Footer/Footer";

// Context
import ProtectedRoute from "./Components/Context/ProtectedRoute";
import { CartProvider } from "./Components/Context/CartContext";
import { AuthProvider } from "./Components/Context/AuthContext";
import { WishlistProvider } from "./Components/Context/WishListContext";




const App = () => {
  return (
    <AuthProvider>
      <CartProvider>
        <WishlistProvider>
          <Navbar />

          <Routes>
            {/* Home Page */}
            <Route
              path="/"
              element={
                <>
                  <Slider />
                  <Popular />
                  <NewArrival />
                  <Banner />
                  <Blog />
                  <Voucher />
                  <FeaturedProduct />
                </>
              }
            />

            {/* Products by category */}
            <Route path="/products/:category" element={<Products />} />

            {/* Protected Routes */}
            <Route
              path="/cart"
              element={
                <ProtectedRoute>
                  <Cart />
                </ProtectedRoute>
              }
            />
            <Route
              path="/checkout"
              element={
                <ProtectedRoute>
                  <Checkout />
                </ProtectedRoute>
              }
            />
            <Route
              path="/wishlist"
              element={
                <ProtectedRoute>
                  <Wishlist />
                </ProtectedRoute>
              }
            />

            {/* Static Pages */}
            <Route path="/contact" element={<Contact />} />
            <Route path="/about" element={<About />} />

            {/* Blog */}
            <Route path="/blog/:id" element={<BlogPage />} />

            {/* Auth */}
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/auth" element={<Auth />} />
          </Routes>

          <Footer />
        </WishlistProvider>
      </CartProvider>
    </AuthProvider>
  );
};

export default App;
