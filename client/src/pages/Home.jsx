import React, { useState, useEffect } from 'react';
import ProductCard from '../components/ProductCard';

const Home = ({ activeFilter, setActiveFilter }) => {
    const [products, setProducts] = useState([]);
    const [filteredProducts, setFilteredProducts] = useState([]);

    useEffect(() => {
        fetch('/api/products')
            .then(res => res.json())
            .then(data => {
                setProducts(data);
                setFilteredProducts(data);
            })
            .catch(err => console.error(err));
    }, []);

    useEffect(() => {
        if (activeFilter === 'all') {
            setFilteredProducts(products);
        } else {
            setFilteredProducts(products.filter(p => p.category === activeFilter));
        }
    }, [activeFilter, products]);

    const scrollToShop = () => {
        document.getElementById('shop').scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <div>
            <header className="hero">
                <div className="hero-content">
                    <h1>Elevate Your Lifestyle</h1>
                    <p>Curated collections for the modern individual.</p>
                    <button className="cta-btn" onClick={scrollToShop}>Shop Now</button>
                </div>
            </header>

            <section id="shop" className="shop-section">
                <h2 className="section-title">Latest Collections</h2>
                <div className="categories-filter">
                    <button className={`filter-btn ${activeFilter === 'all' ? 'active' : ''}`} onClick={() => setActiveFilter('all')}>All</button>
                    <button className={`filter-btn ${activeFilter === 'men' ? 'active' : ''}`} onClick={() => setActiveFilter('men')}>Men</button>
                    <button className={`filter-btn ${activeFilter === 'women' ? 'active' : ''}`} onClick={() => setActiveFilter('women')}>Women</button>
                    <button className={`filter-btn ${activeFilter === 'home' ? 'active' : ''}`} onClick={() => setActiveFilter('home')}>Home Decor</button>
                    <button className={`filter-btn ${activeFilter === 'toys' ? 'active' : ''}`} onClick={() => setActiveFilter('toys')}>Toys</button>
                </div>

                <div className="product-grid">
                    {filteredProducts.map(product => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            </section>
        </div>
    );
};

export default Home;
