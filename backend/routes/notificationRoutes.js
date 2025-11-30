import express from "express";
import {
  getUserNotifications,
  markAsRead,
} from "../controllers/notificationController.js";
import { protect } from "../middleware/authMiddleware.js";
import {
  validateMongoId,
  handleValidationErrors,
} from "../middleware/validationMiddleware.js";

const router = express.Router();

// Both routes are for the logged-in user, so they are protected
router.get("/", protect, getUserNotifications);
router.patch(
  "/:id",
  protect,
  validateMongoId("id"), // ✅ Validate the URL parameter
  handleValidationErrors, // ✅ Check for any validation errors
  markAsRead
);

export default router;
