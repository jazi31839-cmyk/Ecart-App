import React, { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import Navbar from './components/Navbar';
import CartSidebar from './components/CartSidebar';
import CheckoutModal from './components/CheckoutModal';
import Home from './pages/Home';
import Tracking from './pages/Tracking';

function App() {
  const [activeFilter, setActiveFilter] = useState('all');

  return (
    <CartProvider>
      <div className="App">
        <Navbar activeFilter={activeFilter} onFilterChange={setActiveFilter} />
        <Routes>
          <Route path="/" element={<Home activeFilter={activeFilter} setActiveFilter={setActiveFilter} />} />
          <Route path="/tracking" element={<Tracking />} />
        </Routes>
        <CartSidebar />
        <CheckoutModal />
      </div>
    </CartProvider>
  );
}

export default App;
