// src/App.jsx
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./Components/Navbar/Navbar";
import Slider from "./Components/Slider/Slider";
import Voucher from "./Components/Voucher/Voucher";
import Sorter from "./Components/Sorter/Sorter";
import Banner from "./Components/Banner/Banner";
import FeaturedProduct from "./Components/FeaturedProduct/FeaturedProduct";
import NewArrival from "./Components/NewArrival/NewArrival";
import Popular from "./Components/Popular/Popular";
import Footer from "./Components/Footer/Footer";
import Blog from "./Components/Blog/Blog";
import Products from "./Components/Products/Products"; // Product page
import Checkout from "./Components/Checkout/Checkout"


const App = () => {
  return (
   <>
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
              <Sorter />
              <FeaturedProduct />
              
            </>
          }
        />

        {/* Products page (dynamic category) */}
        <Route path="/products/:category" element={<Products />} />
        <Route path="/cart" element={<Checkout/>} />
      </Routes>
      
      <Footer />
   </>
  );
};

export default App;
