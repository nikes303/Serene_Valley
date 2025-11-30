import asyncHandler from "express-async-handler";
import Booking from "../models/Booking.js";
import Cabin from "../models/Cabin.js";

// @desc    Get dashboard analytics
// @route   GET /api/analytics
export const getAnalytics = asyncHandler(async (req, res) => {
  const totalBookings = await Booking.countDocuments();
  const availableCabins = await Cabin.countDocuments({ status: "available" });

  const salesData = await Booking.aggregate([
    { $match: { status: { $in: ["verified", "checked-in", "checked-out"] } } },
    { $group: { _id: null, totalSales: { $sum: "$totalPrice" } } },
  ]);
  const totalSales = salesData.length > 0 ? salesData[0].totalSales : 0;

  res.json({ totalBookings, availableCabins, totalSales });
});

export const getBookingsAfterDate = asyncHandler(async (req, res) => {
  const { date } = req.query;
  if (!date) {
    res.status(400);
    throw new Error("Date parameter is required");
  }

  const bookings = await Booking.find({
    createdAt: { $gte: new Date(date) },
    status: { $in: ["verified", "checked-in", "checked-out"] },
  });

  res.status(200).json(bookings);
});

export const getStaysAfterDate = asyncHandler(async (req, res) => {
  const { date } = req.query;
  if (!date) {
    res.status(400);
    throw new Error("Date parameter is required");
  }

  const stays = await Booking.find({
    startDate: { $gte: new Date(date) },
    status: { $in: ["verified", "checked-in"] },
  }).populate("user", "name");

  res.status(200).json(stays);
});
