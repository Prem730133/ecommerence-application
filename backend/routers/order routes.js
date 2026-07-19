// ==========================================
// routes/orderRoutes.js
// ==========================================

const express = require("express");
const router = express.Router();

const {
    placeOrder,
    getOrders,
    getOrderById,
    updateOrderStatus,
    deleteOrder
} = require("../controllers/orderController");

const auth = require("../middleware/auth");

// ===========================
// Protected Routes
// ===========================

// Place a new order
router.post("/", auth, placeOrder);

// Get all orders of logged-in user
router.get("/", auth, getOrders);

// Get single order
router.get("/:id", auth, getOrderById);

// Update order status (Admin)
router.put("/:id", auth, updateOrderStatus);

// Delete order
router.delete("/:id", auth, deleteOrder);

module.exports = router;