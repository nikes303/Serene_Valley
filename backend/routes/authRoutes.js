// backend/routes/authRoutes.js
import express from "express";
import { registerUser, loginUser } from "../controllers/authController.js";
import {
  registerUserRules,
  loginUserRules,
  handleValidationErrors,
} from "../middleware/validationMiddleware.js";
const router = express.Router();

router.post(
  "/register",
  registerUserRules, // ✅ Apply registration rules
  handleValidationErrors, // ✅ Check for validation errors
  registerUser
);

router.post(
  "/login",
  loginUserRules, // ✅ Apply login rules
  handleValidationErrors, // ✅ Check for validation errors
  loginUser
);

export default router;
