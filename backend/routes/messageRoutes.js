import express from "express";
import {
  createMessage,
  getAllMessages,
  replyToMessage,
  deleteMessage,
} from "../controllers/messageController.js";
import { protect, adminOnly } from "../middleware/authMiddleware.js";
import {
  createMessageRules,
  replyToMessageRules,
  validateMongoId,
  handleValidationErrors,
} from "../middleware/validationMiddleware.js";
const router = express.Router();

// Public route for anyone to send a message
router.post("/", createMessageRules, handleValidationErrors, createMessage);
// Admin routes
router.get("/", protect, adminOnly, getAllMessages);
router.put(
  "/:id/reply",
  protect,
  adminOnly,
  validateMongoId("id"), // ✅ Validate URL param
  replyToMessageRules, // ✅ Validate request body
  handleValidationErrors, // ✅ Check for errors
  replyToMessage
);
router.delete(
  "/:id",
  protect,
  adminOnly,
  validateMongoId("id"), // ✅ Validate URL param
  handleValidationErrors, // ✅ Check for errors
  deleteMessage
);
export default router;
