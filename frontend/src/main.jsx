import { BrowserRouter } from "react-router-dom";
import App from "./App";
import { AuthProvider } from "./Components/Context/AuthContext";
import { CartProvider } from "./Components/Context/CartContext";
import { WishlistProvider } from "./Components/Context/WishListContext";

ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <AuthProvider>
      <CartProvider>
        <WishlistProvider>
          <App />
        </WishlistProvider>
      </CartProvider>
    </AuthProvider>
  </BrowserRouter>
);
