import Setting from "../models/Settings.js";
import asyncHandler from "express-async-handler";
// @desc    Get application settings
// @route   GET /api/settings
// @access  Private (Admin)
export const getSettings = asyncHandler(async (req, res) => {
  // There should only ever be one settings document
  const settings = await Setting.findOne({});
  if (!settings) {
    // If no settings exist yet, create a default one
    const newSettings = await Setting.create({});
    return res.json(newSettings);
  }
  res.json(settings);
});

// @desc    Update application settings
// @route   PUT /api/settings
// @access  Private (Admin)
export const updateSettings = asyncHandler(async (req, res) => {
  // Find the single settings document and update it with the request body
  const updatedSettings = await Setting.findOneAndUpdate({}, req.body, {
    new: true, // Return the modified document
    upsert: true, // Create it if it doesn't exist
  });
  res.json(updatedSettings);
});
