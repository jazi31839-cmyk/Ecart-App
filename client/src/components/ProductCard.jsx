import React from 'react';
import { useCart } from '../context/CartContext';

const ProductCard = ({ product }) => {
    const { addToCart } = useCart();

    return (
        <div className="product-card">
            <img src={product.image} alt={product.name} className="product-image" />
            <div className="product-info">
                <div className="product-category">{product.category}</div>
                <h3 className="product-title">{product.name}</h3>
                <div className="product-price">${product.price}</div>
                <button className="add-to-cart-btn" onClick={() => addToCart(product)}>
                    <i className="fa-solid fa-cart-plus"></i> Add to Cart
                </button>
            </div>
        </div>
    );
};

export default ProductCard;
