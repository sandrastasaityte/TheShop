import React from 'react'
import Navbar from './Components/Navbar/Navbar'
import FeaturedProduct from './Components/FeaturedProduct/FeaturedProduct'
import Slider from './Components/Slider/Slider'
import ProductsGuide from './Components/ProductsGuide/ProductsGuide'
import NewArrival from './Components/NewArrival/NewArrival'
import Banner from './Components/Banner/Banner'
import Blog from './Components/Blog/Blog'
import Popular from './Components/Popular/Popular'
import Sorter from './Components/Sorter/Sorter'
import Voucher from './Components/Voucher/Voucher'
import Footer from './Components/Footer/Footer'



const App = () => {
  return (
    <div>
      <Navbar/>
      <Slider/>
      <ProductsGuide/>
      <NewArrival/>
      <Banner/>
      <Blog/>
      <Popular/>
      <Voucher/>
      <Sorter/>
      <FeaturedProduct/>
      <Footer/>
   

 

      
    </div>
  )  
}

export default App
