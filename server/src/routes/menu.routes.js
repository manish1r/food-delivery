import express from "express";
import {
  getMenuByRestaurant,
  addMenuItem,
  updateMenuItem,
  deleteMenuItem
} from "../controllers/menu.controller.js"; // ✅ correct path

const router = express.Router();

// Routes
router.get("/:restaurant_id", getMenuByRestaurant);
router.post("/", addMenuItem);
router.put("/:id", updateMenuItem);
router.delete("/:id", deleteMenuItem);

export default router;
