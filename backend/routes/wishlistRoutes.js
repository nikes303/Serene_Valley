import express from "express";
import {
  getWishlist,
  addToWishlist,
  removeFromWishlist,
} from "../controllers/wishlistController.js";
import { protect } from "../middleware/authMiddleware.js";
import {
  wishlistRules,
  validateMongoId,
  handleValidationErrors,
} from "../middleware/validationMiddleware.js";
const router = express.Router();

// All wishlist routes are protected for the logged-in user
router.get("/", protect, getWishlist);
router.post(
  "/",
  protect,
  wishlistRules, // ✅ Validate the request body
  handleValidationErrors, // ✅ Check for errors
  addToWishlist
);
router.delete(
  "/:cabinId",
  protect,
  validateMongoId("cabinId"), // ✅ Validate the URL parameter
  handleValidationErrors, // ✅ Check for errors
  removeFromWishlist
);

export default router;
