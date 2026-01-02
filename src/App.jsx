import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Products from './pages/Products';
import Cart from './pages/Cart';
import RetailerPromotions from './pages/RetailerPromotions';
import RetailerPredictions from './pages/RetailerPredictions';
import Navigation from './components/Navigation';

function App() {
  return (
    <Router>
      <div className="min-h-screen">
        <Navigation />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/retailer/promotions" element={<RetailerPromotions />} />
          <Route path="/retailer/predictions" element={<RetailerPredictions />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;


