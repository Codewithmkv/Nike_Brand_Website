import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './components/Login';
import Products from './components/ProductListing';
import ProductDetail from './components/ProductDetail';
import CartPage from './components/CartPage'; // <-- import CartPage

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/products" element={<Products />} />
        <Route path="/product/:productId" element={<ProductDetail />} />
        <Route path="/cart" element={<CartPage />} /> {/* <-- Add Cart route */}
      </Routes>
    </Router>
  );
}

export default App;
