// bookingController.js - Cleaned and fixed version

import { differenceInDays } from "date-fns";
import Booking from "../models/Booking.js";
import Cabin from "../models/Cabin.js";
import Notification from "../models/Notification.js";
import asyncHandler from "express-async-handler";

// @desc    Create a booking
// @route   POST /api/bookings
// @access  Private (User)
export const createBooking = asyncHandler(async (req, res) => {
  const { cabinId, startDate, endDate, guestsCount, note } = req.body;
  const userId = req.user._id;

  console.log("Creating booking with data:", {
    cabinId,
    startDate,
    endDate,
    guestsCount,
    userId,
  });

  // Validate cabin existence
  const cabin = await Cabin.findById(cabinId);
  if (!cabin) {
    return res.status(404).json({ error: "Cabin not found" });
  }

  // Validate dates
  const start = new Date(startDate);
  const end = new Date(endDate);

  if (isNaN(start.getTime()) || isNaN(end.getTime())) {
    return res.status(400).json({ error: "Invalid dates provided" });
  }

  // Calculate number of nights
  const numNights = differenceInDays(end, start);
  if (numNights <= 0) {
    return res.status(400).json({ error: "End date must be after start date" });
  }

  // Validate guests count
  if (!guestsCount || guestsCount < 1) {
    return res.status(400).json({ error: "Guest count must be at least 1" });
  }

  // Validate cabin price
  if (typeof cabin.pricePerNight !== "number") {
    return res.status(400).json({ error: "Cabin price not configured" });
  }

  const totalPrice = numNights * cabin.pricePerNight;

  // Create booking
  const booking = await Booking.create({
    user: userId,
    cabin: cabinId,
    startDate: start,
    endDate: end,
    guestsCount,
    numNights,
    totalPrice,
    note,
    status: "pending",
  });

  // Populate the booking for response
  const populatedBooking = await Booking.findById(booking._id)
    .populate("cabin", "name images")
    .populate("user", "name email");

  // Create admin notification
  await Notification.create({
    message: `New booking request from ${req.user.name} for ${
      cabin.name
    } (${start.toLocaleDateString()} - ${end.toLocaleDateString()}).`,
    type: "booking_update",
    booking: booking._id,
  });

  console.log("Booking created successfully:", populatedBooking._id);
  res.status(201).json(populatedBooking);
});

// @desc    Get bookings for the logged-in user
// @route   GET /api/bookings/my-bookings
// @access  Private (User)
export const getUserBookings = asyncHandler(async (req, res) => {
  const bookings = await Booking.find({ user: req.user._id })
    .populate("cabin", "name images")
    .sort({ startDate: -1 });

  if (!bookings || bookings.length === 0) {
    return res.status(404).json({ error: "No bookings found for this user." });
  }

  res.status(200).json(bookings);
});

// @desc    Get all bookings
// @route   GET /api/bookings
// @access  Private (Admin)
export const getAllBookings = asyncHandler(async (req, res) => {
  const { status, sort = "-createdAt" } = req.query;

  let query = {};
  if (status && status !== "all") {
    query.status = status;
  }

  const bookings = await Booking.find(query)
    .populate("cabin", "name images")
    .populate("user", "name email")
    .sort(sort);

  res.status(200).json({
    data: bookings,
    count: bookings.length,
  });
});

// @desc    Update booking status (verify, decline, check-in, etc.)
// @route   PATCH /api/bookings/:id/status
// @access  Private (Admin)
export const updateBookingStatus = asyncHandler(async (req, res) => {
  const { status, declineReason } = req.body;

  const booking = await Booking.findByIdAndUpdate(
    req.params.id,
    { status, ...(declineReason && { declineReason }) },
    { new: true, runValidators: true }
  ).populate("cabin user");

  if (!booking) {
    return res.status(404).json({ error: "Booking not found" });
  }

  // Send notification to user based on status change
  let userMessage = "";
  if (status === "verified") {
    userMessage = `Your booking for ${booking.cabin.name} has been verified!`;
  } else if (status === "declined") {
    userMessage = `Your booking for ${booking.cabin.name} was declined. Reason: ${declineReason}`;
  } else if (status === "checked-in") {
    userMessage = `You have been checked in to ${booking.cabin.name}. Enjoy your stay!`;
  }

  if (userMessage) {
    await Notification.create({
      user: booking.user._id,
      message: userMessage,
      type: status === "declined" ? "error" : "success",
      booking: booking._id,
    });
  }

  res.status(200).json(booking);
});

// @desc    Cancel a booking
// @route   PATCH /api/bookings/:id/cancel
// @access  Private (User)
export const cancelBooking = asyncHandler(async (req, res) => {
  const booking = await Booking.findById(req.params.id);

  if (!booking) {
    return res.status(404).json({ error: "Booking not found" });
  }

  // Ensure the user cancelling is the one who made the booking
  if (booking.user.toString() !== req.user._id.toString()) {
    return res.status(403).json({ error: "User not authorized" });
  }

  booking.status = "cancelled";
  await booking.save();

  res.status(200).json({ message: "Booking cancelled successfully" });
});

// @desc    Delete a booking
// @route   DELETE /api/bookings/:id
// @access  Private (Admin)
export const deleteBooking = asyncHandler(async (req, res) => {
  const booking = await Booking.findById(req.params.id);

  if (!booking) {
    return res.status(404).json({ message: "Booking not found" });
  }

  await Booking.findByIdAndDelete(req.params.id);
  res.status(204).send();
});

// @desc    Get bookings created after a certain date
export const getBookingsAfterDate = asyncHandler(async (req, res) => {
  const { date } = req.query;
  const bookings = await Booking.find({
    createdAt: { $gte: new Date(date) },
  });
  res.status(200).json(bookings);
});

// @desc    Get today's activity (verified, checked-in, checked-out)
// @route   GET /api/bookings/today-activity
// @access  Private (Admin)
export const getTodayActivity = asyncHandler(async (req, res) => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);

  const activities = await Booking.find({
    $and: [
      {
        $or: [
          { status: "checked-in" },
          { status: "checked-out" },
          { status: "verified" },
        ],
      },
      {
        $or: [
          { createdAt: { $gte: today, $lt: tomorrow } },
          { updatedAt: { $gte: today, $lt: tomorrow } },
        ],
      },
    ],
  }).populate("user", "name");

  res.status(200).json(activities);
});

// @desc    Get stays after a specific date
export const getStaysAfterDate = asyncHandler(async (req, res) => {
  const { date } = req.query;
  const stays = await Booking.find({
    startDate: { $gte: new Date(date) },
    status: { $in: ["verified", "checked-in"] },
  }).populate("cabin", "name");

  res.status(200).json(stays);
});
