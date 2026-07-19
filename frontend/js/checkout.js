// Checkout Operations Script

document.addEventListener("DOMContentLoaded", function() {
    initCheckout();
});

function initCheckout() {
    const cart = window.getCart();
    if (cart.length === 0) {
        window.showToast("Your cart is empty! Redirecting to products...", "error");
        setTimeout(() => {
            window.location.href = "products.html";
        }, 1500);
        return;
    }

    // Populate user info if logged in
    const currentUser = window.getCurrentUser();
    if (currentUser) {
        document.getElementById("fullName").value = currentUser.name || "";
        document.getElementById("email").value = currentUser.email || "";
        document.getElementById("phone").value = currentUser.phone || "";
    }

    // Render Order Summary
    renderOrderSummary(cart);

    // Form submission
    const form = document.getElementById("checkoutForm");
    if (form) {
        form.addEventListener("submit", function(e) {
            e.preventDefault();
            placeOrder(cart);
        });
    }
}

function renderOrderSummary(cart) {
    const summaryTable = document.querySelector(".order-summary table");
    if (!summaryTable) return;

    let subtotal = 0;
    let rowsHtml = "";

    cart.forEach(item => {
        const itemSubtotal = item.price * item.quantity;
        subtotal += itemSubtotal;
        rowsHtml += `
            <tr>
                <td style="text-align: left; font-size: 14px;">${item.name} <span style="color:#6c757d;">x ${item.quantity}</span></td>
                <td style="font-weight: bold;">₹${itemSubtotal.toLocaleString('en-IN')}</td>
            </tr>
        `;
    });

    rowsHtml += `
        <tr>
            <td style="text-align: left; font-size: 14px;">Delivery Charges</td>
            <td style="color: #198754; font-weight: bold;">FREE</td>
        </tr>
        <tr style="background-color: #f8f9fa;">
            <th style="text-align: left; font-size: 16px;">Total</th>
            <th style="font-size: 18px; color: #198754;">₹${subtotal.toLocaleString('en-IN')}</th>
        </tr>
    `;

    summaryTable.innerHTML = rowsHtml;
}

function placeOrder(cart) {
    // Collect shipping details
    const shippingDetails = {
        name: document.getElementById("fullName").value.trim(),
        email: document.getElementById("email").value.trim(),
        phone: document.getElementById("phone").value.trim(),
        address: document.getElementById("address").value.trim(),
        city: document.getElementById("city").value.trim(),
        state: document.getElementById("state").value.trim(),
        pinCode: document.getElementById("pinCode").value.trim()
    };

    // Get payment method
    let paymentMethod = "Cash on Delivery";
    const paymentOptions = document.getElementsByName("payment");
    if (paymentOptions.length > 0) {
        if (paymentOptions[1] && paymentOptions[1].checked) paymentMethod = "Credit / Debit Card";
        else if (paymentOptions[2] && paymentOptions[2].checked) paymentMethod = "UPI";
    }

    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    // Create unique order
    const orderId = Math.floor(100000 + Math.random() * 900000); // 6-digit order ID
    const today = new Date();
    const formattedDate = today.toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'long',
        year: 'numeric'
    });

    const newOrder = {
        orderId: orderId,
        date: formattedDate,
        items: cart,
        total: subtotal,
        status: "Processing",
        shippingAddress: shippingDetails,
        paymentMethod: paymentMethod
    };

    // Save order to user's orders history in localStorage
    const orders = JSON.parse(localStorage.getItem("orders")) || [];
    orders.push(newOrder);
    localStorage.setItem("orders", JSON.stringify(orders));

    // Clear cart
    localStorage.removeItem("cart");

    window.showToast("Order placed successfully! Redirecting to orders...", "success");

    // Redirect to orders page after a short delay
    setTimeout(() => {
        window.location.href = "orders.html";
    }, 1500);
}