import Notification from "../models/Notification.js";
import asyncHandler from "express-async-handler";
// @desc    Get notifications for the logged-in user
// @route   GET /api/notifications
// @access  Private (User)
export const getUserNotifications = asyncHandler(async (req, res) => {
  const notifications = await Notification.find({ user: req.user._id }).sort({
    createdAt: -1,
  });
  res.json(notifications);
});

// @desc    Mark a notification as read
// @route   PATCH /api/notifications/:id
// @access  Private (User)
export const markAsRead = asyncHandler(async (req, res) => {
  const notification = await Notification.findById(req.params.id);

  if (!notification) {
    return res.status(404).json({ error: "Notification not found" });
  }

  // Ensure the user owns this notification
  if (notification.user.toString() !== req.user._id.toString()) {
    return res.status(403).json({ error: "User not authorized" });
  }

  notification.read = true;
  const updatedNotification = await notification.save();

  res.json(updatedNotification);
});
