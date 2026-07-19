// ==========================================
// routes/productRoutes.js
// ==========================================

const express = require("express");
const router = express.Router();

const {
    getAllProducts,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct
} = require("../controllers/productController");

const auth = require("../middleware/auth");

// ===========================
// Public Routes
// ===========================

// Get all products
router.get("/", getAllProducts);

// Get single product
router.get("/:id", getProductById);

// ===========================
// Protected Routes
// ===========================

// Add new product
router.post("/", auth, createProduct);

// Update product
router.put("/:id", auth, updateProduct);

// Delete product
router.delete("/:id", auth, deleteProduct);

module.exports = router;