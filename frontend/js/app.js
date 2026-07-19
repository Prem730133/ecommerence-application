// Global Application Script - Dynamic Cart, Authentication, Header State, Homepage, and Orders Listing

// Cart helpers
window.getCart = function() {
    return JSON.parse(localStorage.getItem('cart')) || [];
};

window.saveCart = function(cart) {
    localStorage.setItem('cart', JSON.stringify(cart));
    window.updateHeader();
};

window.addToCart = function(productId, quantity = 1) {
    productId = parseInt(productId);
    quantity = parseInt(quantity);
    
    // Find the product in products database
    const product = window.products.find(p => p.id === productId);
    if (!product) {
        window.showToast("Product not found!", "error");
        return;
    }
    
    if (!product.inStock) {
        window.showToast("Product is out of stock!", "error");
        return;
    }

    let cart = window.getCart();
    const existingIndex = cart.findIndex(item => item.id === productId);

    if (existingIndex > -1) {
        cart[existingIndex].quantity += quantity;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            category: product.category,
            quantity: quantity
        });
    }

    window.saveCart(cart);
    window.showToast(`Added ${product.name} to cart!`, "success");
};

// Auth helpers
window.getCurrentUser = function() {
    return JSON.parse(localStorage.getItem('currentUser')) || null;
};

window.logout = function() {
    localStorage.removeItem('currentUser');
    window.showToast("Logged out successfully!", "success");
    setTimeout(() => {
        window.location.href = "index.html";
    }, 1000);
};

// UI Notification Toast
window.showToast = function(message, type = "success") {
    // Check if toast container already exists
    let toastContainer = document.getElementById("toast-container");
    if (!toastContainer) {
        toastContainer = document.createElement("div");
        toastContainer.id = "toast-container";
        toastContainer.style.position = "fixed";
        toastContainer.style.bottom = "20px";
        toastContainer.style.right = "20px";
        toastContainer.style.zIndex = "9999";
        document.body.appendChild(toastContainer);
    }

    const toast = document.createElement("div");
    toast.className = `toast ${type}`;
    toast.innerText = message;
    
    // Toast styling
    toast.style.background = type === "success" ? "#198754" : "#dc3545";
    toast.style.color = "#fff";
    toast.style.padding = "12px 24px";
    toast.style.margin = "8px 0";
    toast.style.borderRadius = "8px";
    toast.style.boxShadow = "0 4px 12px rgba(0,0,0,0.15)";
    toast.style.fontSize = "15px";
    toast.style.fontWeight = "bold";
    toast.style.fontFamily = "sans-serif";
    toast.style.opacity = "0";
    toast.style.transition = "opacity 0.3s ease, transform 0.3s ease";
    toast.style.transform = "translateY(20px)";

    toastContainer.appendChild(toast);

    // Trigger animations
    setTimeout(() => {
        toast.style.opacity = "1";
        toast.style.transform = "translateY(0)";
    }, 50);

    // Remove toast after 3 seconds
    setTimeout(() => {
        toast.style.opacity = "0";
        toast.style.transform = "translateY(20px)";
        setTimeout(() => {
            toastContainer.removeChild(toast);
        }, 300);
    }, 3000);
};

// Header State Synchronization
window.updateHeader = function() {
    const navUl = document.querySelector("nav ul");
    if (!navUl) return;

    const cart = window.getCart();
    const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    const currentUser = window.getCurrentUser();

    // Rebuild nav list dynamically to include auth states and cart counts
    let html = `
        <li><a href="index.html" class="${window.location.pathname.endsWith('index.html') || window.location.pathname === '/' ? 'active' : ''}">Home</a></li>
        <li><a href="products.html" class="${window.location.pathname.includes('products.html') || window.location.pathname.includes('product.html') ? 'active' : ''}">Products</a></li>
        <li><a href="cart.html" class="${window.location.pathname.includes('cart.html') ? 'active' : ''}">Cart (${cartCount})</a></li>
        <li><a href="orders.html" class="${window.location.pathname.includes('orders.html') ? 'active' : ''}">Orders</a></li>
    `;

    if (currentUser) {
        html += `
            <li style="color: #ffc107; font-weight: bold; margin-left: 10px; display: flex; align-items: center;">👋 Hello, ${currentUser.name.split(' ')[0]}</li>
            <li><a href="#" onclick="window.logout(); return false;">Logout</a></li>
        `;
    } else {
        html += `
            <li><a href="login.html" class="${window.location.pathname.includes('login.html') ? 'active' : ''}">Login</a></li>
            <li><a href="register.html" class="${window.location.pathname.includes('register.html') ? 'active' : ''}">Register</a></li>
        `;
    }

    navUl.innerHTML = html;
};

// Page specific initialisation on DOMContentLoaded
document.addEventListener("DOMContentLoaded", function() {
    window.updateHeader();

    const path = window.location.pathname;

    // Homepage logic
    if (path.endsWith("index.html") || path === "" || path.endsWith("/")) {
        initHomepage();
    }

    // Orders page logic
    if (path.endsWith("orders.html")) {
        initOrdersPage();
    }
});

// Homepage Initialization
function initHomepage() {
    const container = document.querySelector(".product-container");
    if (!container) return;

    // Fetch first 4 items as "Featured Products"
    const featured = window.products.slice(0, 4);
    
    let html = "";
    featured.forEach(product => {
        html += `
            <div class="product-card">
                <a href="product.html?id=${product.id}">
                    <img src="${product.image}" alt="${product.name}" onerror="this.src='https://via.placeholder.com/250x220?text=${encodeURIComponent(product.name)}'">
                </a>
                <h3>${product.name}</h3>
                <p>₹${product.price.toLocaleString('en-IN')}</p>
                <div style="margin-top: 10px;">
                    <a href="product.html?id=${product.id}" style="display: inline-block;">
                        <button style="background: #6c757d; color: white; padding: 8px 12px; font-size: 14px;">Details</button>
                    </a>
                    <button onclick="window.addToCart(${product.id})" style="background: #0d6efd; color: white; padding: 8px 12px; font-size: 14px; margin-left: 5px;">Add to Cart</button>
                </div>
            </div>
        `;
    });

    container.innerHTML = html;
}

// Orders Page Initialization
function initOrdersPage() {
    const container = document.querySelector(".orders-container");
    if (!container) return;

    // Load orders from localStorage
    const orders = JSON.parse(localStorage.getItem("orders")) || [];

    let html = `
        <h1>My Orders</h1>
        <p>View all your previous orders.</p>
    `;

    if (orders.length === 0) {
        html += `
            <div style="text-align: center; padding: 50px 20px; background: white; border-radius: 10px; box-shadow: 0 2px 8px rgba(0,0,0,0.1); margin-top: 20px;">
                <h2 style="color: #6c757d; margin-bottom: 15px;">You have placed no orders yet.</h2>
                <a href="products.html">
                    <button style="background: #0d6efd; color: white; padding: 12px 30px; font-size: 16px;">Start Shopping Now</button>
                </a>
            </div>
        `;
    } else {
        // Reverse array to show newest orders first
        const sortedOrders = [...orders].reverse();
        sortedOrders.forEach(order => {
            let itemsHtml = "";
            order.items.forEach(item => {
                itemsHtml += `
                    <tr>
                        <td>${item.name}</td>
                        <td>${item.quantity}</td>
                        <td>₹${item.price.toLocaleString('en-IN')}</td>
                    </tr>
                `;
            });

            // Map status CSS class
            let statusClass = "processing";
            if (order.status.toLowerCase() === "delivered") statusClass = "delivered";
            if (order.status.toLowerCase() === "shipped") statusClass = "shipped";

            html += `
                <div class="order-card" style="box-shadow: 0 4px 12px rgba(0,0,0,0.08); border-left: 4px solid #0d6efd; margin-top: 20px;">
                    <div class="order-header" style="border-bottom: 1px solid #eee; padding-bottom: 10px;">
                        <h3>Order #${order.orderId}</h3>
                        <span class="status ${statusClass}">${order.status}</span>
                    </div>
                    <p style="margin: 10px 0;"><strong>Order Date:</strong> ${order.date}</p>
                    <p style="margin-bottom: 10px;"><strong>Shipping to:</strong> ${order.shippingAddress.name}, ${order.shippingAddress.city} - ${order.shippingAddress.pinCode}</p>
                    
                    <table class="order-table" style="margin-bottom: 15px;">
                        <thead>
                            <tr>
                                <th>Product</th>
                                <th>Quantity</th>
                                <th>Price</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${itemsHtml}
                        </tbody>
                    </table>
                    <div style="display: flex; justify-content: space-between; align-items: center;">
                        <h3 style="color: #2b2b2b;">Total Amount: ₹${order.total.toLocaleString('en-IN')}</h3>
                        <span style="color: #6c757d; font-size: 14px;">Paid via: ${order.paymentMethod}</span>
                    </div>
                </div>
            `;
        });
    }

    container.innerHTML = html;
}