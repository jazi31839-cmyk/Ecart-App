import React, { useState } from 'react';
import { useCart } from '../context/CartContext';

const CheckoutModal = () => {
    const { isCheckoutOpen, closeCheckout, cart, total, clearCart } = useCart();
    const [formData, setFormData] = useState({
        customerName: '',
        mobileNumber: '',
        address: '',
        paymentMethod: 'Credit Card (Mock)'
    });
    const [success, setSuccess] = useState(false);
    const [orderId, setOrderId] = useState(null);

    if (!isCheckoutOpen) return null;

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const orderData = {
            ...formData,
            items: cart,
            total
        };

        try {
            const res = await fetch('/api/order', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(orderData)
            });
            const data = await res.json();
            if (data.success) {
                setOrderId(data.orderId);
                setSuccess(true);
                clearCart();
            } else {
                alert('Order failed: ' + data.message);
            }
        } catch (err) {
            console.error(err);
            alert('Something went wrong.');
        }
    };

    if (success) {
        return (
            <div className="modal-overlay">
                <div className="modal-content" style={{ textAlign: 'center' }}>
                    <i className="fa-solid fa-circle-check" style={{ fontSize: '3rem', color: 'var(--success)', marginBottom: '1rem' }}></i>
                    <h2>Order Placed!</h2>
                    <p>Your tracking number is your Mobile Number.</p>
                    <p>A confirmation message has been sent to {formData.mobileNumber}</p>
                    <p style={{ fontWeight: 'bold', margin: '1rem 0' }}>Order ID: {orderId}</p>
                    <button className="pay-btn" onClick={() => {
                        setSuccess(false);
                        closeCheckout();
                        window.location.reload();
                    }}>Continue Shopping</button>
                </div>
            </div>
        );
    }

    return (
        <div className="modal-overlay">
            <div className="modal-content">
                <h2>Secure Checkout</h2>
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Full Name</label>
                        <input type="text" name="customerName" required placeholder="John Doe" value={formData.customerName} onChange={handleChange} />
                    </div>
                    <div className="form-group">
                        <label>Mobile Number (For Tracking)</label>
                        <input type="tel" name="mobileNumber" required placeholder="+1 234 567 8900" value={formData.mobileNumber} onChange={handleChange} />
                    </div>
                    <div className="form-group">
                        <label>Address</label>
                        <textarea name="address" required placeholder="123 Main St, City" value={formData.address} onChange={handleChange}></textarea>
                    </div>
                    <div className="form-group">
                        <label>Payment Method</label>
                        <select name="paymentMethod" value={formData.paymentMethod} onChange={handleChange}>
                            <option>Credit Card (Mock)</option>
                            <option>PayPal (Mock)</option>
                            <option>Cash on Delivery</option>
                        </select>
                    </div>
                    <button type="submit" className="pay-btn">Place Order (${total.toFixed(2)})</button>
                    <button type="button" className="cancel-btn" onClick={closeCheckout}>Cancel</button>
                </form>
            </div>
        </div>
    );
};

export default CheckoutModal;
