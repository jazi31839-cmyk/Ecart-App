const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');
const mongoose = require('mongoose');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, 'public')));

// MongoDB Connection
mongoose.connect('mongodb://127.0.0.1:27017/luxe_cart')
    .then(() => console.log('MongoDB Connected Successfully'))
    .catch(err => {
        console.error('MongoDB Connection Error:', err);
        console.error('Make sure MongoDB is running on port 27017');
    });

// Schemas
const productSchema = new mongoose.Schema({
    id: Number,
    name: String,
    category: String,
    price: Number,
    image: String
});

const orderSchema = new mongoose.Schema({
    orderId: String,
    customerName: String,
    mobileNumber: String,
    items: Array,
    total: Number,
    status: { type: String, default: 'Processing' },
    date: { type: Date, default: Date.now }
});

const Product = mongoose.model('Product', productSchema);
const Order = mongoose.model('Order', orderSchema);

// Initial Seed Data
const seedProducts = async () => {
    const count = await Product.countDocuments();
    if (count === 0) {
        const products = [
            // Men
            { id: 1, name: "Premium Leather Jacket", category: "men", price: 199.99, image: "https://images.unsplash.com/photo-1551028919-ac6635f0e5c9?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bGVhdGhlciUyMGphY2tldHxlbnwwfHwwfHx8MA%3D%3D" },
            { id: 2, name: "Formal Oxford Shoes", category: "men", price: 89.99, image: "https://images.unsplash.com/photo-1614252369475-531eba835eb1?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fG1lbnMl20c2hvZXN8ZW58MHx8MHx8fDA%3D" },
            { id: 3, name: "Classic Wristwatch", category: "men", price: 299.99, image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8d2F0Y2h8ZW58MHx8MHx8fDA%3D" },
            { id: 10, name: "Smart Casual Blazer", category: "men", price: 129.99, image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3" },
            { id: 11, name: "Running Sneakers", category: "men", price: 79.99, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3" },
            { id: 12, name: "Aviator Sunglasses", category: "men", price: 149.99, image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3" },
            // Women
            { id: 4, name: "Silk Evening Gown", category: "women", price: 249.99, image: "https://plus.unsplash.com/premium_photo-1673356301389-13647413d7ca?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8ZHJlc3N8ZW58MHx8MHx8fDA%3D" },
            { id: 5, name: "Designer Handbag", category: "women", price: 159.99, image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8aGFuZGJhZ3xlbnwwfHwwfHx8MA%3D%3D" },
            { id: 6, name: "Gold Pendant Necklace", category: "women", price: 129.99, image: "https://images.unsplash.com/photo-1599643478518-17488fbbcd75?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8bmVja2xhY2V8ZW58MHx8MHx8fDA%3D" },
            { id: 13, name: "Summer Floral Dress", category: "women", price: 59.99, image: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3" },
            { id: 14, name: "Diamond Stud Earrings", category: "women", price: 499.99, image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3" },
            { id: 15, name: "Heeled Ankle Boots", category: "women", price: 119.99, image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3" },
            // Home
            { id: 7, name: "Smart Aroma Diffuser", category: "home", price: 49.99, image: "https://plus.unsplash.com/premium_photo-1675716443562-b771d72a3da7?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8YXJvbWElMjBkaWZmdXNlcnxlbnwwfHwwfHx8MA%3D%3D" },
            { id: 8, name: "Modern Table Lamp", category: "home", price: 79.99, image: "https://images.unsplash.com/photo-1507473888900-52a11b6f4266?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bGFtcHxlbnwwfHwwfHx8MA%3D%3D" },
            { id: 9, name: "Ceramic Vase Set", category: "home", price: 39.99, image: "https://images.unsplash.com/photo-1612196808214-b7e239e5f6b7?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8dmFzZXxlbnwwfHwwfHx8MA%3D%3D" },
            { id: 16, name: "Plush Throw Blanket", category: "home", price: 34.99, image: "https://images.unsplash.com/photo-1580301762395-9c5277e311f6?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3" },
            { id: 17, name: "Minimalist Wall Clock", category: "home", price: 45.99, image: "https://images.unsplash.com/photo-1583209814683-c023dd293cc6?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3" },
            { id: 18, name: "Indoor Potted Plant", category: "home", price: 29.99, image: "https://images.unsplash.com/photo-1485955900006-10f6237e2a13?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3" },
            // Toys
            { id: 19, name: "Remote Control Racing Car", category: "toys", price: 45.99, image: "https://images.unsplash.com/photo-1594736797933-d0501ba2fe65?w=500&auto=format&fit=crop&q=60" },
            { id: 20, name: "Interactive Robot Toy", category: "toys", price: 59.99, image: "https://images.unsplash.com/photo-1546776310-eef45dd6d63c?w=500&auto=format&fit=crop&q=60" },
            { id: 21, name: "Educational Building Blocks", category: "toys", price: 34.99, image: "https://images.unsplash.com/photo-1587654062353-9993309aef8b?w=500&auto=format&fit=crop&q=60" },
            { id: 22, name: "Dreamy Pink Dollhouse", category: "toys", price: 89.99, image: "https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?w=500&auto=format&fit=crop&q=60" },
            { id: 23, name: "Stuffed Teddy Bear", category: "toys", price: 19.99, image: "https://images.unsplash.com/photo-1559454403-b8fb88521f11?w=500&auto=format&fit=crop&q=60" },
            { id: 24, name: "Kids Kitchen Playset", category: "toys", price: 69.99, image: "https://images.unsplash.com/photo-1566908829550-e6551b00279c?w=500&auto=format&fit=crop&q=60" },
            { id: 25, name: "Magnetic Drawing Board", category: "toys", price: 14.99, image: "https://images.unsplash.com/photo-1516627145497-ae6968895b74?w=500&auto=format&fit=crop&q=60" },
            { id: 26, name: "Superhero Action Figure", category: "toys", price: 24.99, image: "https://images.unsplash.com/photo-1626278664285-f796b9ee7806?w=500&auto=format&fit=crop&q=60" },
        ];
        await Product.insertMany(products);
        console.log("Products Seeded");
    }
};
seedProducts();

// Routes
app.get('/api/products', async (req, res) => {
    try {
        const category = req.query.category;
        let query = {};
        if (category) {
            query.category = category;
        }
        const products = await Product.find(query);
        res.json(products);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

app.post('/api/order', async (req, res) => {
    try {
        const { customerName, mobileNumber, items, total } = req.body;
        const orderId = 'ORD-' + Math.floor(Math.random() * 100000);

        const newOrder = new Order({
            orderId,
            customerName,
            mobileNumber,
            items,
            total,
            status: 'Processing',
            date: new Date()
        });

        await newOrder.save();

        console.log(`[SMS Gateway] Sending SMS to ${mobileNumber}: Your order ${orderId} has been placed successfully!`);

        /* 
        // REAL SMS IMPLEMENTATION (Requires Twilio Account)
        // 1. Run: npm install twilio
        // 2. Add your credentials below
        
        const accountSid = 'YOUR_TWILIO_ACCOUNT_SID';
        const authToken = 'YOUR_TWILIO_AUTH_TOKEN';
        const client = require('twilio')(accountSid, authToken);

        client.messages
        .create({
            body: `LuxeCart: Your order ${orderId} has been placed!`,
            from: '+1234567890', // Your Twilio Number
            to: mobileNumber
        })
        .then(message => console.log(message.sid));
        */

        res.json({ success: true, orderId, message: "Order placed successfully!", messageSent: true });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

app.get('/api/track/:mobile', async (req, res) => {
    try {
        const mobile = req.params.mobile;
        const customerOrders = await Order.find({ mobileNumber: mobile });

        if (customerOrders.length > 0) {
            res.json({ success: true, orders: customerOrders });
        } else {
            res.json({ success: false, message: "No orders found for this code." });
        }
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// Update order status endpoint (for demo purposes)
app.post('/api/admin/update-status', async (req, res) => {
    try {
        const { orderId, status } = req.body;
        const order = await Order.findOneAndUpdate({ orderId }, { status }, { new: true });

        if (order) {
            res.json({ success: true, message: `Order ${orderId} updated to ${status}` });
        } else {
            res.status(404).json({ success: false, message: "Order not found" });
        }
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});


app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
