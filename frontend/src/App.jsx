import React, { useState } from 'react';
import { loadStripe } from "@stripe/stripe-js";
import { Elements } from "@stripe/react-stripe-js";
import CheckoutForm from './Components/Checkout/CheckoutForm';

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

const stripePromise = loadStripe("pk_test_yourPublishableKey");

const App = () => {
  const [clientSecret, setClientSecret] = useState("");

  const createPaymentIntent = async () => {
    const res = await fetch("http://localhost:5000/api/payment", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ amount: 5000, currency: "eur" }),
    });
    const data = await res.json();
    setClientSecret(data.clientSecret);
  };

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
      <button onClick={createPaymentIntent}>Start Payment</button>
      {clientSecret && (
        <Elements stripe={stripePromise}>
          <CheckoutForm clientSecret={clientSecret} />
        </Elements>
      )}
      <Footer/>
    </div>
  )
}

export default App
