import express from "express";
// 👇 1. Import ALL necessary controller functions
import {
  getCabins,
  createCabin,
  getCabinById,
  updateCabin,
  deleteCabin,
} from "../controllers/cabinController.js";
import { protect, adminOnly } from "../middleware/authMiddleware.js";
import upload from "../middleware/uploadMiddleware.js";
import {
  createCabinRules,
  handleValidationErrors,
} from "../middleware/validationMiddleware.js";
import { getCabinBookedDates } from "../controllers/cabinController.js";
// 👇 2. Initialize the router at the top
const router = express.Router();

// 👇 3. Define the routes cleanly once
router
  .route("/")
  .get(getCabins)
  .post(
    protect,
    adminOnly,
    upload.single("images"),
    createCabinRules,
    handleValidationErrors,
    createCabin
  );

router
  .route("/:id")
  .get(getCabinById)
  .put(protect, adminOnly, upload.single("images"), updateCabin)
  .delete(protect, adminOnly, deleteCabin);
router.get("/:id/booked-dates", getCabinBookedDates);
export default router;
