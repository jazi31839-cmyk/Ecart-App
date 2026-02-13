import React, { useState } from 'react';

const Tracking = () => {
    const [mobile, setMobile] = useState('');
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(false);
    const [searched, setSearched] = useState(false);

    const handleTrack = async (e) => {
        e.preventDefault();
        setLoading(true);
        setSearched(true);
        try {
            const res = await fetch(`/api/track/${mobile}`);
            const data = await res.json();
            if (data.success) {
                setOrders(data.orders);
            } else {
                setOrders([]);
            }
        } catch (err) {
            console.error(err);
            setOrders([]);
        }
        setLoading(false);
    };

    return (
        <div style={{ padding: '4rem 5%', minHeight: '60vh' }}>
            <h2 className="section-title">Track Your Order</h2>
            <form onSubmit={handleTrack} className="search-box">
                <input
                    type="text"
                    placeholder="Enter Mobile Number"
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value)}
                    required
                />
                <button type="submit">{loading ? 'Searching...' : 'Track'}</button>
            </form>

            {searched && orders.length === 0 && (
                <p style={{ textAlign: 'center', color: 'var(--text-secondary)' }}>No orders found for this number.</p>
            )}

            {orders.map(order => (
                <div key={order.orderId} className="order-card">
                    <h3>Order ID: <span className="highlight">{order.orderId}</span></h3>
                    <p>Status: <span className={`status-badge ${order.status.toLowerCase().replace(' ', '-')}`}>{order.status}</span></p>
                    <p>Total: ${order.total.toFixed(2)}</p>
                    <div style={{ marginTop: '1rem' }}>
                        {order.items.map((item, idx) => (
                            <p key={idx} style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                                - {item.name}
                            </p>
                        ))}
                    </div>
                </div>
            ))}
        </div>
    );
};

export default Tracking;
