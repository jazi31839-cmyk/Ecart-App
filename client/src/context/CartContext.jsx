import { createContext, useState, useContext } from 'react';

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
    const [cart, setCart] = useState([]);
    const [isCartOpen, setIsCartOpen] = useState(false);
    const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

    const addToCart = (product) => {
        setCart((prev) => [...prev, product]);
        setIsCartOpen(true);
    };

    const removeFromCart = (index) => {
        setCart((prev) => prev.filter((_, i) => i !== index));
    };

    const clearCart = () => {
        setCart([]);
    };

    const toggleCart = () => {
        setIsCartOpen(!isCartOpen);
    };

    const openCheckout = () => {
        setIsCartOpen(false);
        setIsCheckoutOpen(true);
    };

    const closeCheckout = () => {
        setIsCheckoutOpen(false);
    };

    const total = cart.reduce((sum, item) => sum + item.price, 0);

    return (
        <CartContext.Provider value={{
            cart, addToCart, removeFromCart, clearCart,
            isCartOpen, toggleCart,
            isCheckoutOpen, openCheckout, closeCheckout,
            total
        }}>
            {children}
        </CartContext.Provider>
    );
};
