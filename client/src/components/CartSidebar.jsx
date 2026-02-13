import React from 'react';
import { useCart } from '../context/CartContext';

const CartSidebar = () => {
    const { cart, removeFromCart, isCartOpen, toggleCart, total, openCheckout } = useCart();

    return (
        <div className={`cart-sidebar ${isCartOpen ? 'open' : ''}`} id="cart-sidebar">
            <div className="cart-header">
                <h3>Your Cart</h3>
                <button onClick={toggleCart} className="close-cart"><i className="fa-solid fa-xmark"></i></button>
            </div>
            <div className="cart-items" id="cart-items">
                {cart.length === 0 ? (
                    <p className="empty-msg" style={{ textAlign: 'center', color: 'var(--text-secondary)', marginTop: '2rem' }}>Your cart is empty.</p>
                ) : (
                    cart.map((item, index) => (
                        <div className="cart-item" key={`${item.id}-${index}`}>
                            <div className="cart-item-info">
                                <h4>{item.name}</h4>
                                <span className="cart-item-price">${item.price}</span>
                            </div>
                            <button className="remove-btn" onClick={() => removeFromCart(index)}>
                                <i className="fa-solid fa-trash"></i>
                            </button>
                        </div>
                    ))
                )}
            </div>
            <div className="cart-footer">
                <div className="total-row">
                    <span>Total</span>
                    <span id="cart-total">${total.toFixed(2)}</span>
                </div>
                <button className="checkout-btn" onClick={() => {
                    if (cart.length > 0) openCheckout();
                    else alert("Cart is empty!");
                }}>Checkout</button>
            </div>
        </div>
    );
};

export default CartSidebar;
