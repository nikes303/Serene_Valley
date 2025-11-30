// backend/controllers/userController.js - UPDATED
import User from "../models/User.js";
import asyncHandler from "express-async-handler";

export const getCurrentUser = asyncHandler(async (req, res) => {
  console.log("--- 4. ENTERED GETCURRENTUSER CONTROLLER ---");
  if (req.user) {
    console.log("--- 5. SENDING USER RESPONSE ---");
    res.json(req.user);
  } else {
    res.status(404).json({ error: "User not found" });
  }
});

// @desc    Update current user's profile
// @route   PUT /api/users/me
// @access  Private
export const updateCurrentUser = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user.id);

  if (user) {
    // Update name if provided
    if (req.body.name) {
      user.name = req.body.name;
    }

    // ✅ HANDLE UPLOADED FILE
    if (req.file) {
      user.profilePic = `/uploads/${req.file.filename}`; // Use the uploaded file path
    } else if (req.body.profilePic) {
      // Fallback to string profilePic from body if no file uploaded
      user.profilePic = req.body.profilePic;
    }

    // Don't allow password updates here - should be separate endpoint
    if (req.body.password) {
      return res.status(400).json({
        error:
          "Password cannot be updated from this endpoint. Use /updatepassword instead.",
      });
    }

    const updatedUser = await user.save();

    res.json({
      _id: updatedUser._id,
      name: updatedUser.name,
      email: updatedUser.email,
      role: updatedUser.role,
      profilePic: updatedUser.profilePic,
    });
  } else {
    res.status(404).json({ error: "User not found" });
  }
});

export const getAllUsers = asyncHandler(async (req, res) => {
  const users = await User.find({}).select("-password");
  res.json(users);
});
