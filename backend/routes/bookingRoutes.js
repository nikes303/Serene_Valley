import express from "express";
import { protect, adminOnly } from "../middleware/authMiddleware.js";
import {
  createBookingRules,
  updateBookingStatusRules,
  validateMongoId,
  handleValidationErrors,
} from "../middleware/validationMiddleware.js";

const router = express.Router();

// Temporary debug - check what's available
import * as bookingController from "../controllers/bookingController.js";

console.log(
  "Available exports from bookingController:",
  Object.keys(bookingController)
);

// Use the namespace import for all controller functions
const {
  createBooking,
  getUserBookings,
  getAllBookings,
  updateBookingStatus,
  cancelBooking,
  deleteBooking,
} = bookingController;

// User routes
router.post(
  "/",
  protect,
  createBookingRules,
  handleValidationErrors,
  createBooking
);

router.get("/my-bookings", protect, getUserBookings);

router.patch(
  "/:id/cancel",
  protect,
  validateMongoId("id"),
  handleValidationErrors,
  cancelBooking
);

// Admin routes
router.get("/", protect, adminOnly, getAllBookings);

router.patch(
  "/:id/status",
  protect,
  adminOnly,
  validateMongoId("id"),
  updateBookingStatusRules,
  handleValidationErrors,
  updateBookingStatus
);

router.delete(
  "/:id",
  protect,
  adminOnly,
  validateMongoId("id"),
  handleValidationErrors,
  deleteBooking
);

export default router;
