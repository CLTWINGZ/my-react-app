// App.jsx
import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./Header";
import LandingPage from "./LandingPage";
import ProductListingPage from "./ProductListingPage";
import ShoppingCartPage from "./ShoppingCartPage";

function App() {
  // cart is an object: { [plantId]: { plant, qty } }
  const [cart, setCart] = useState({});

  return (
    <Router>
      <Header cartCount={Object.values(cart).reduce((sum, item) => sum + item.qty, 0)} />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route
          path="/productlistpage"
          element={<ProductListingPage cart={cart} setCart={setCart} />}
        />
        <Route
          path="/cart"
          element={<ShoppingCartPage cart={cart} setCart={setCart} />}
        />
      </Routes>
    </Router>
  );
}

export default App;
