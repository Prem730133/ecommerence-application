// ==========================================
// controllers/productController.js
// ==========================================

const Product = require("../models/Product");

// ==========================================
// Get All Products
// ==========================================
const getAllProducts = async (req, res) => {

    try {

        const products = await Product.find();

        res.status(200).json(products);

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

// ==========================================
// Get Product By ID
// ==========================================
const getProductById = async (req, res) => {

    try {

        const product = await Product.findById(req.params.id);

        if (!product) {

            return res.status(404).json({
                success: false,
                message: "Product not found."
            });

        }

        res.status(200).json(product);

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

// ==========================================
// Create Product
// ==========================================
const createProduct = async (req, res) => {

    try {

        const {
            name,
            description,
            category,
            brand,
            price,
            stock,
            image,
            rating
        } = req.body;

        const product = await Product.create({

            name,
            description,
            category,
            brand,
            price,
            stock,
            image,
            rating

        });

        res.status(201).json({
            success: true,
            message: "Product created successfully.",
            product
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

// ==========================================
// Update Product
// ==========================================
const updateProduct = async (req, res) => {

    try {

        const product = await Product.findByIdAndUpdate(

            req.params.id,

            req.body,

            {
                new: true,
                runValidators: true
            }

        );

        if (!product) {

            return res.status(404).json({
                success: false,
                message: "Product not found."
            });

        }

        res.status(200).json({
            success: true,
            message: "Product updated successfully.",
            product
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

// ==========================================
// Delete Product
// ==========================================
const deleteProduct = async (req, res) => {

    try {

        const product = await Product.findByIdAndDelete(req.params.id);

        if (!product) {

            return res.status(404).json({
                success: false,
                message: "Product not found."
            });

        }

        res.status(200).json({
            success: true,
            message: "Product deleted successfully."
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

// ==========================================
// Export Controllers
// ==========================================
module.exports = {

    getAllProducts,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct

};