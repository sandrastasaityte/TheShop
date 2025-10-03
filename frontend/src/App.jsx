import React from 'react';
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

function App() {
  return (
    <div>
      <Navbar />
      <Slider />
      <Banner />
      <Popular />
      <ProductGuide />
      <NewArrival />
      <Voucher />
      <Sorter />
      <FeaturedProduct />
      <Footer />
    </div>
  );
}

export default App;
