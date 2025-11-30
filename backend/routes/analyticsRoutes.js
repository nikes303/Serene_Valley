import { protect, adminOnly } from "../middleware/authMiddleware.js";
import express from "express";
// 👇 1. Import the new controller functions
import {
  getAnalytics,
  getBookingsAfterDate,
  getStaysAfterDate,
} from "../controllers/analyticsController.js";
const router = express.Router();

// This route gets the main stats for the dashboard cards
router.get("/", protect, adminOnly, getAnalytics);

// 👇 2. Add the new routes for the charts
router.get("/bookings-after-date", protect, adminOnly, getBookingsAfterDate);
router.get("/stays-after-date", protect, adminOnly, getStaysAfterDate);

export default router;
