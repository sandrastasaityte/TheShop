import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { BrowserRouter } from "react-router-dom";
import { CartProvider } from "./Components/Context/CartContext"; // correct path
import { WishlistProvider } from "./Components/Context/WishlistContext";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <CartProvider>
      <WishlistProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
      </WishlistProvider>
    </CartProvider>
  </React.StrictMode>
);
