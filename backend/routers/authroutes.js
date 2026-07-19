// ==========================================
// routes/authRoutes.js
// ==========================================

const express = require("express");
const router = express.Router();

const {
    registerUser,
    loginUser,
    getProfile
} = require("../controllers/authController");

const auth = require("../middleware/auth");

// ===========================
// Public Routes
// ===========================

// Register User
router.post("/register", registerUser);

// Login User
router.post("/login", loginUser);

// ===========================
// Protected Route
// ===========================

// Get Logged-in User Profile
router.get("/profile", auth, getProfile);

module.exports = router;