// Shopping Cart Operations Script

document.addEventListener("DOMContentLoaded", function() {
    renderCart();
    renderRecommendations();
});

function renderCart() {
    const tbody = document.querySelector(".cart-table tbody");
    const cartSummary = document.querySelector(".cart-summary");
    const cartSection = document.querySelector(".cart-section");

    if (!tbody || !cartSummary) return;

    const cart = window.getCart();

    if (cart.length === 0) {
        // Show empty cart view
        cartSection.innerHTML = `
            <h1>Shopping Cart</h1>
            <div style="text-align: center; padding: 50px 20px; background: white; border-radius: 10px; box-shadow: 0 2px 8px rgba(0,0,0,0.1); margin-top: 20px;">
                <h2 style="color: #6c757d; margin-bottom: 20px;">Your cart is empty</h2>
                <a href="products.html">
                    <button style="background: #0d6efd; color: white; padding: 12px 30px; font-size: 16px; border-radius: 5px;">Go Shop Now</button>
                </a>
            </div>
        `;
        cartSummary.style.display = "none";
        return;
    }

    // Restore summary display in case it was hidden
    cartSummary.style.display = "block";

    let html = "";
    let totalItems = 0;
    let subtotal = 0;

    cart.forEach((item, index) => {
        const itemSubtotal = item.price * item.quantity;
        subtotal += itemSubtotal;
        totalItems += item.quantity;

        html += `
            <tr data-id="${item.id}">
                <td style="font-weight: bold; text-align: left; padding-left: 20px;">
                    <a href="product.html?id=${item.id}" style="color: #0d6efd; text-decoration: none;">${item.name}</a>
                </td>
                <td>
                    <img src="${item.image}" alt="${item.name}" width="80" onerror="this.src='https://via.placeholder.com/80?text=Product'" style="margin: 0 auto; display: block; border-radius: 5px;">
                </td>
                <td style="font-weight: bold;">₹${item.price.toLocaleString('en-IN')}</td>
                <td>
                    <input type="number" value="${item.quantity}" min="1" onchange="updateQuantity(${item.id}, this.value)" style="width: 60px; padding: 6px; text-align: center; border-radius: 4px; border: 1px solid #ccc;">
                </td>
                <td style="font-weight: bold; color: #198754;">₹${itemSubtotal.toLocaleString('en-IN')}</td>
                <td>
                    <button onclick="removeFromCart(${item.id})" style="background: #dc3545; color: white; padding: 6px 12px; font-size: 13px; border-radius: 4px;">Remove</button>
                </td>
            </tr>
        `;
    });

    tbody.innerHTML = html;

    // Render Order Summary
    cartSummary.innerHTML = `
        <h2>Order Summary</h2>
        <p style="margin: 10px 0;"><strong>Items:</strong> ${totalItems}</p>
        <p style="margin: 10px 0;"><strong>Subtotal:</strong> ₹${subtotal.toLocaleString('en-IN')}</p>
        <p style="margin: 10px 0;"><strong>Delivery:</strong> <span style="color: #198754; font-weight: bold;">FREE</span></p>
        <hr style="border: 0; border-top: 1px solid #eee; margin: 15px 0;">
        <h3 style="margin-bottom: 20px;">Total: ₹${subtotal.toLocaleString('en-IN')}</h3>
        <a href="checkout.html">
            <button style="width: 100%; max-width: 300px; padding: 12px; background: #198754; color: white; font-size: 16px; font-weight: bold; border-radius: 6px; border: none; cursor: pointer;">Proceed to Checkout</button>
        </a>
    `;
}

window.updateQuantity = function(productId, quantity) {
    quantity = parseInt(quantity);
    if (isNaN(quantity) || quantity < 1) {
        quantity = 1;
    }

    let cart = window.getCart();
    const itemIndex = cart.findIndex(item => item.id === productId);
    if (itemIndex > -1) {
        cart[itemIndex].quantity = quantity;
        window.saveCart(cart);
        renderCart();
    }
};

window.removeFromCart = function(productId) {
    let cart = window.getCart();
    const filteredCart = cart.filter(item => item.id !== productId);
    
    // Find item name for toast message
    const item = cart.find(item => item.id === productId);
    const itemName = item ? item.name : "Product";

    window.saveCart(filteredCart);
    renderCart();
    window.showToast(`Removed ${itemName} from cart.`, "error");
};

// Render Recommendations in the Cart page
function renderRecommendations() {
    const recommendedGrid = document.querySelector(".recommended .product-grid");
    if (!recommendedGrid) return;

    const cart = window.getCart();
    const cartIds = cart.map(item => item.id);

    // Get 3 items not in the cart (to avoid recommending what they already have)
    const recommendations = window.products
        .filter(p => !cartIds.includes(p.id) && p.inStock)
        .slice(0, 3);

    // Fallback: If all are in cart, show first 3 in database
    const finalRecs = recommendations.length >= 3 ? recommendations : window.products.filter(p => p.inStock).slice(0, 3);

    let html = "";
    finalRecs.forEach(product => {
        html += `
            <div class="product-card" style="box-shadow: 0 4px 8px rgba(0,0,0,0.06); border-radius: 8px;">
                <a href="product.html?id=${product.id}">
                    <img src="${product.image}" alt="${product.name}" onerror="this.src='https://via.placeholder.com/250x220?text=${encodeURIComponent(product.name)}'" style="height: 180px; object-fit: contain; margin: 0 auto 10px;">
                </a>
                <h3 style="font-size: 15px; margin: 8px 0; height: 40px; overflow: hidden; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical;">${product.name}</h3>
                <p style="color: #198754; font-size: 16px; font-weight: bold; margin-bottom: 10px;">₹${product.price.toLocaleString('en-IN')}</p>
                <div style="display: flex; gap: 6px; justify-content: center;">
                    <a href="product.html?id=${product.id}">
                        <button style="background: #6c757d; color: white; padding: 6px 10px; font-size: 12px;">View</button>
                    </a>
                    <button onclick="window.addToCart(${product.id}); setTimeout(renderCart, 200);" style="background: #0d6efd; color: white; padding: 6px 10px; font-size: 12px;">Add to Cart</button>
                </div>
            </div>
        `;
    });

    recommendedGrid.innerHTML = html;
}