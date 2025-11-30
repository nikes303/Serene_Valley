import express from "express";

import { protect, adminOnly } from "../middleware/authMiddleware.js";
import {
  registerUserRules, // ✅ Reuse the rules from user registration
  validateMongoId,
  handleValidationErrors,
  createBookingRules,
} from "../middleware/validationMiddleware.js";
import {
  createAdmin,
  deleteUser,
  createBookingForUser, // We will create this controller next
} from "../controllers/adminController.js";
const router = express.Router();
router.post(
  "/users",
  protect,
  adminOnly,
  registerUserRules, // ✅ Validate name, email, and password
  handleValidationErrors,
  createAdmin
);
router.delete(
  "/users/:id",
  protect,
  adminOnly,
  validateMongoId("id"), // ✅ Validate the user ID in the URL
  handleValidationErrors,
  deleteUser
);
router.post(
  "/bookings",
  protect,
  adminOnly,
  createBookingRules, // Reuse the same validation rules
  handleValidationErrors,
  createBookingForUser
);
export default router;
