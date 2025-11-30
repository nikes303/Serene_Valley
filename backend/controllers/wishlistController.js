import Wishlist from "../models/Wishlist.js";
import asyncHandler from "express-async-handler";
// @desc    Get user's wishlist
// @route   GET /api/wishlist
// @access  Private
export const getWishlist = asyncHandler(async (req, res) => {
  const wishlistItems = await Wishlist.find({ user: req.user._id }).populate(
    "cabin"
  );
  res.json(wishlistItems);
});

// @desc    Add a cabin to the wishlist
// @route   POST /api/wishlist
// @access  Private
export const addToWishlist = asyncHandler(async (req, res) => {
  const { cabinId } = req.body;
  const userId = req.user._id;

  // Check if the item is already in the wishlist
  const existingItem = await Wishlist.findOne({
    user: userId,
    cabin: cabinId,
  });
  if (existingItem) {
    return res.status(400).json({ error: "Cabin already in wishlist" });
  }

  const wishlistItem = await Wishlist.create({
    user: userId,
    cabin: cabinId,
  });

  res.status(201).json(wishlistItem);
});

// @desc    Remove a cabin from the wishlist
// @route   DELETE /api/wishlist/:cabinId
// @access  Private
export const removeFromWishlist = asyncHandler(async (req, res) => {
  const { cabinId } = req.params;
  const userId = req.user._id;

  const result = await Wishlist.deleteOne({ user: userId, cabin: cabinId });

  if (result.deletedCount === 0) {
    return res.status(404).json({ error: "Item not found in wishlist" });
  }

  res.status(204).send(); // No content
});
