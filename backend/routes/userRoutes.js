import express from "express";
import {
  getCurrentUser,
  updateCurrentUser,
  getAllUsers,
} from "../controllers/userController.js";
import { protect, adminOnly } from "../middleware/authMiddleware.js";
import {
  updateUserRules,
  handleValidationErrors,
} from "../middleware/validationMiddleware.js";
import upload from "../middleware/uploadMiddleware.js"; // ADD THIS IMPORT

const router = express.Router();

// Routes for the logged-in user
router.get("/me", protect, getCurrentUser);

// UPDATED ROUTE: Add upload middleware before validation
router.put(
  "/me",
  protect,
  upload.single("profilePic"), // ✅ ADD UPLOAD MIDDLEWARE HERE
  updateUserRules,
  handleValidationErrors,
  updateCurrentUser
);

// Route for admins
router.get("/", protect, adminOnly, getAllUsers);
// Add this to your userRoutes.js temporarily
router.get("/debug", protect, async (req, res) => {
  res.json({
    user: req.user,
    profilePic: req.user.profilePic,
  });
});
export default router;
