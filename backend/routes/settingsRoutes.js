import express from "express";
import {
  getSettings,
  updateSettings,
} from "../controllers/settingsController.js";
import { protect, adminOnly } from "../middleware/authMiddleware.js";
import {
  updateSettingsRules,
  handleValidationErrors,
} from "../middleware/validationMiddleware.js";
const router = express.Router();
router.get("/", protect, adminOnly, getSettings);
router.put(
  "/",
  protect,
  adminOnly,
  updateSettingsRules, // ✅ Validate the incoming data
  handleValidationErrors, // ✅ Check for any errors
  updateSettings
);
export default router;
