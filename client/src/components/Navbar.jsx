import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const Navbar = ({ activeFilter, onFilterChange }) => {
    const { cart, toggleCart } = useCart();
    const location = useLocation();
    const isHome = location.pathname === '/';

    return (
        <nav className="navbar">
            <Link to="/" className="logo">LuxeCart<span className="dot">.</span></Link>
            <div className="nav-links">
                {isHome ? (
                    <>
                        <a href="#" className={activeFilter === 'all' ? 'active' : ''} onClick={(e) => { e.preventDefault(); onFilterChange('all'); }}>Home</a>
                        <a href="#" className={activeFilter === 'men' ? 'active' : ''} onClick={(e) => { e.preventDefault(); onFilterChange('men'); }}>Men</a>
                        <a href="#" className={activeFilter === 'women' ? 'active' : ''} onClick={(e) => { e.preventDefault(); onFilterChange('women'); }}>Women</a>
                        <a href="#" className={activeFilter === 'home' ? 'active' : ''} onClick={(e) => { e.preventDefault(); onFilterChange('home'); }}>Home Decor</a>
                        <a href="#" className={activeFilter === 'toys' ? 'active' : ''} onClick={(e) => { e.preventDefault(); onFilterChange('toys'); }}>Toys</a>
                    </>
                ) : (
                    <Link to="/">Shop Now</Link>
                )}
                <Link to="/tracking">Track Order</Link>
            </div>
            <div className="nav-icons">
                <div className="cart-icon" onClick={toggleCart}>
                    <i className="fa-solid fa-bag-shopping"></i>
                    <span id="cart-count">{cart.length}</span>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
