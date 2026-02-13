document.addEventListener('DOMContentLoaded', () => {
    fetchProducts();
    updateCartUI();
});

let allProducts = [];
let cart = [];

// Fetch Products from Backend
async function fetchProducts() {
    try {
        const res = await fetch('/api/products');
        allProducts = await res.json();
        renderProducts(allProducts);
    } catch (err) {
        console.error("Failed to load products:", err);
    }
}

// Render Products
function renderProducts(products) {
    const grid = document.getElementById('product-grid');
    grid.innerHTML = '';

    if (products.length === 0) {
        grid.innerHTML = '<p class="text-secondary text-center">No products found.</p>';
        return;
    }

    products.forEach(product => {
        const card = document.createElement('div');
        card.classList.add('product-card');
        card.innerHTML = `
            <img src="${product.image}" alt="${product.name}" class="product-image">
            <div class="product-info">
                <div class="product-category">${product.category}</div>
                <h3 class="product-title">${product.name}</h3>
                <div class="product-price">$${product.price}</div>
                <button class="add-to-cart-btn" onclick="addToCart(${product.id})">
                    <i class="fa-solid fa-cart-plus"></i> Add to Cart
                </button>
            </div>
        `;
        grid.appendChild(card);
    });
}

// Filter Products
function filterProducts(category) {
    // Update active button
    document.querySelectorAll('.filter-btn, .nav-links a').forEach(btn => {
        btn.classList.remove('active');
        if (btn.innerText.toLowerCase() === category || (category === 'all' && btn.innerText === 'Home' && btn.tagName === 'A')) {
            // handle nav highlighting simply
        }
    });

    if (category === 'all') {
        renderProducts(allProducts);
    } else {
        const filtered = allProducts.filter(p => p.category === category);
        renderProducts(filtered);
    }
}

// Scroll to Shop
function scrollToShop() {
    document.getElementById('shop').scrollIntoView({ behavior: 'smooth' });
}

// Cart Logic
function addToCart(id) {
    const product = allProducts.find(p => p.id === id);
    if (product) {
        cart.push(product);
        updateCartUI();
        // Optional: Show toast
        const btn = event.target.closest('button');
        const originalText = btn.innerHTML;
        btn.innerHTML = '<i class="fa-solid fa-check"></i> Added';
        setTimeout(() => btn.innerHTML = originalText, 1000);
    }
}

function removeFromCart(index) {
    cart.splice(index, 1);
    updateCartUI();
}

function updateCartUI() {
    const cartCount = document.getElementById('cart-count');
    const cartItems = document.getElementById('cart-items');
    const cartTotal = document.getElementById('cart-total');

    // Update Count
    cartCount.innerText = cart.length;

    // Update List
    cartItems.innerHTML = '';
    let total = 0;

    if (cart.length === 0) {
        cartItems.innerHTML = '<p style="text-align:center; color: var(--text-secondary); margin-top:2rem;">Your cart is empty.</p>';
    } else {
        cart.forEach((item, index) => {
            total += item.price;
            const itemElem = document.createElement('div');
            itemElem.classList.add('cart-item');
            itemElem.innerHTML = `
                <div class="cart-item-info">
                    <h4>${item.name}</h4>
                    <span class="cart-item-price">$${item.price}</span>
                </div>
                <button class="remove-btn" onclick="removeFromCart(${index})">
                    <i class="fa-solid fa-trash"></i>
                </button>
            `;
            cartItems.appendChild(itemElem);
        });
    }

    // Update Total
    cartTotal.innerText = '$' + total.toFixed(2);
}

// Toggle Cart Sidebar
const cartSidebar = document.getElementById('cart-sidebar');
function toggleCart() {
    if (cartSidebar.style.right === '0px') {
        cartSidebar.style.right = '-100%'; // Close
    } else {
        cartSidebar.style.right = '0px'; // Open
    }
}

// Checkout Modal
const checkoutModal = document.getElementById('checkout-modal');
const successModal = document.getElementById('success-modal');

function openCheckout() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }
    toggleCart(); // Close sidebar
    checkoutModal.style.display = 'flex';
}

function closeCheckout() {
    checkoutModal.style.display = 'none';
}

// Handle Form Submit
document.getElementById('checkout-form').addEventListener('submit', async (e) => {
    e.preventDefault();

    const name = document.getElementById('cust-name').value;
    const mobile = document.getElementById('cust-mobile').value;
    const address = document.getElementById('cust-address').value;

    // Calculate total
    const total = cart.reduce((sum, item) => sum + item.price, 0);

    const orderData = {
        customerName: name,
        mobileNumber: mobile,
        address: address,
        items: cart,
        total: total
    };

    try {
        const res = await fetch('/api/order', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(orderData)
        });

        const data = await res.json();

        if (data.success) {
            closeCheckout();
            successModal.style.display = 'flex';
            document.getElementById('order-id-display').innerText = `ID: ${data.orderId}`;
            // Clear cart
            cart = [];
            updateCartUI();
        } else {
            alert('Order failed. Please try again.');
        }
    } catch (err) {
        console.error("Order error:", err);
        alert('Something went wrong.');
    }
});

// Close modals when clicking outside
window.onclick = function (event) {
    if (event.target == checkoutModal) {
        closeCheckout();
    }
    if (event.target == successModal) {
        successModal.style.display = 'none';
    }
}
