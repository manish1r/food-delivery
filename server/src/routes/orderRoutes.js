import express from "express";
import {
  getAllOrders,
  getOrdersByUser,
  placeOrder,
  updateOrderStatus,
  deleteOrder,
} from "../controllers/orderController.js";

const router = express.Router();

// ✅ Order Routes
router.get("/", getAllOrders);                // Get all orders
router.get("/user/:user_id", getOrdersByUser); // Get orders by specific user
router.post("/", placeOrder);                 // Place a new order
router.put("/:id", updateOrderStatus);        // Update order status
router.delete("/:id", deleteOrder);           // Delete an order

export default router;
