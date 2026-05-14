import express from "express";
import {
  getReviewsByRestaurant,
  addReview,
  updateReview,
  deleteReview,
} from "../controllers/review.controller.js";

const router = express.Router();

router.get("/:restaurant_id", getReviewsByRestaurant);
router.post("/", addReview);
router.put("/:id", updateReview);
router.delete("/:id", deleteReview);

export default router;
