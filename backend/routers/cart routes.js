// ==========================================
// routes/cartRoutes.js
// ==========================================

const express = require("express");
const router = express.Router();

const {
    getCart,
    addToCart,
    updateCartItem,
    removeFromCart,
    clearCart
} = require("../controllers/cartController");

const auth = require("../middleware/auth");

// ===========================
// Protected Routes
// ===========================

// Get User Cart
router.get("/", auth, getCart);

// Add Product to Cart
router.post("/add", auth, addToCart);

// Update Product Quantity
router.put("/update/:productId", auth, updateCartItem);

// Remove Product from Cart
router.delete("/remove/:productId", auth, removeFromCart);

// Clear Entire Cart
router.delete("/clear", auth, clearCart);

module.exports = router;