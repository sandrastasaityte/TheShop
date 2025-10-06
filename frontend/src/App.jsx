import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from './Components/Navbar/Navbar';
import Slider from './Components/Slider/Slider';
import Banner from './Components/Banner/Banner';
import Popular from './Components/Popular/Popular';
import ProductGuide from './Components/ProductsGuide/ProductsGuide';
import NewArrival from './Components/NewArrival/NewArrival';
import Sorter from './Components/Sorter/Sorter';
import FeaturedProduct from './Components/FeaturedProduct/FeaturedProduct';
import Voucher from './Components/Voucher/Voucher';
import Footer from './Components/Footer/Footer';
import Products from './Components/Products/Products';
import Checkout from "./Components/Checkout/Checkout";
import Category from "./Components/Category/Category";
import CartPage from "./Components/CartPage/CartPage";
import StripeProvider from "./Components/Payments/StripeProvider";


function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/products/:id" element={<Products />} />
         <Route path="/checkout" element={<Checkout />} />  
        <Route path="/category" element={<Category/>}/>
        <Route path="/home/products/:productName" element={<Category />} />
        <Route path="/checkout" element={<StripeProvider />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/" element={
          <>
            <Slider />
            <ProductGuide />
            <Banner />
            <NewArrival />
            <Popular />
            <Voucher />
            <Sorter />
            <FeaturedProduct />
          </>
        } />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
