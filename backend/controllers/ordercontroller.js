// ==========================================
// controllers/orderController.js
// ==========================================

const Order = require("../models/Order");
const Product = require("../models/Product");
const Cart = require("../models/Cart");

// ==========================================
// Place Order
// ==========================================
const placeOrder = async (req, res) => {

    try {

        const {
            items,
            shippingAddress,
            paymentMethod,
            totalAmount
        } = req.body;

        if (!items || items.length === 0) {

            return res.status(400).json({
                success: false,
                message: "Cart is empty."
            });

        }

        // Check Stock
        for (const item of items) {

            const product = await Product.findById(item.product);

            if (!product) {

                return res.status(404).json({
                    success: false,
                    message: "Product not found."
                });

            }

            if (product.stock < item.quantity) {

                return res.status(400).json({
                    success: false,
                    message: `${product.name} is out of stock.`
                });

            }

        }

        // Reduce Stock
        for (const item of items) {

            const product = await Product.findById(item.product);

            product.stock -= item.quantity;

            await product.save();

        }

        // Create Order
        const order = await Order.create({

            user: req.user.id,

            items,

            shippingAddress,

            paymentMethod,

            totalAmount

        });

        // Clear User Cart
        await Cart.findOneAndUpdate(
            { user: req.user.id },
            { items: [] }
        );

        res.status(201).json({

            success: true,

            message: "Order placed successfully.",

            order

        });

    } catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};

// ==========================================
// Get All Orders
// ==========================================
const getOrders = async (req, res) => {

    try {

        const orders = await Order.find({
            user: req.user.id
        })
        .populate("items.product")
        .sort({ createdAt: -1 });

        res.status(200).json({

            success: true,

            count: orders.length,

            orders

        });

    } catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};

// ==========================================
// Get Single Order
// ==========================================
const getOrderById = async (req, res) => {

    try {

        const order = await Order.findById(req.params.id)
            .populate("items.product");

        if (!order) {

            return res.status(404).json({

                success: false,

                message: "Order not found."

            });

        }

        res.status(200).json({

            success: true,

            order

        });

    } catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};

// ==========================================
// Update Order Status
// ==========================================
const updateOrderStatus = async (req, res) => {

    try {

        const { status } = req.body;

        const order = await Order.findById(req.params.id);

        if (!order) {

            return res.status(404).json({

                success: false,

                message: "Order not found."

            });

        }

        order.orderStatus = status;

        await order.save();

        res.status(200).json({

            success: true,

            message: "Order status updated successfully.",

            order

        });

    } catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};

// ==========================================
// Delete Order
// ==========================================
const deleteOrder = async (req, res) => {

    try {

        const order = await Order.findById(req.params.id);

        if (!order) {

            return res.status(404).json({

                success: false,

                message: "Order not found."

            });

        }

        await Order.findByIdAndDelete(req.params.id);

        res.status(200).json({

            success: true,

            message: "Order deleted successfully."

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

    placeOrder,
    getOrders,
    getOrderById,
    updateOrderStatus,
    deleteOrder

};