import asyncHandler from "express-async-handler";
import Cabin from "../models/Cabin.js";
import Booking from "../models/Booking.js";
// ... imports
import { eachDayOfInterval } from "date-fns";

// ... your other controllers

// 👇 Add this new controller
export const getCabinBookedDates = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const bookings = await Booking.find({
    cabin: id,
    status: { $in: ["verified", "checked-in"] },
    endDate: { $gte: new Date() },
  });

  const bookedDates = bookings.flatMap((booking) =>
    eachDayOfInterval({ start: booking.startDate, end: booking.endDate })
  );

  res.status(200).json(bookedDates);
});
// GET ALL CABINS (with filtering)
export const getCabins = asyncHandler(async (req, res) => {
  let filter = {};
  const { capacity, availableFrom } = req.query;

  if (capacity) {
    if (capacity === "small") filter.capacity = { $lte: 2 };
    if (capacity === "medium") filter.capacity = { $gte: 3, $lte: 5 };
    if (capacity === "large") filter.capacity = { $gte: 6 };
  }

  if (availableFrom) {
    const unavailableBookings = await Booking.find({
      startDate: { $lte: new Date(availableFrom) },
      endDate: { $gte: new Date(availableFrom) },
    }).select("cabin");
    const unavailableCabinIds = unavailableBookings.map((b) => b.cabin);
    filter._id = { $nin: unavailableCabinIds };
  }

  const cabins = await Cabin.find(filter);
  res.status(200).json(cabins);
});

// CREATE A CABIN
export const createCabin = asyncHandler(async (req, res) => {
  const { name, capacity, pricePerNight, description } = req.body;
  let images = [];
  if (req.file) {
    images.push(`/uploads/${req.file.filename}`);
  }
  const newCabin = await Cabin.create({
    name,
    capacity,
    pricePerNight,
    description,
    images,
  });
  res.status(201).json(newCabin);
});

// GET A SINGLE CABIN
export const getCabinById = asyncHandler(async (req, res) => {
  const cabin = await Cabin.findById(req.params.id);
  if (cabin) {
    res.json(cabin);
  } else {
    res.status(404);
    throw new Error("Cabin not found");
  }
});

// UPDATE A CABIN
export const updateCabin = asyncHandler(async (req, res) => {
  const cabin = await Cabin.findById(req.params.id);
  if (cabin) {
    if (req.file) {
      req.body.images = [`/uploads/${req.file.filename}`];
    }
    Object.assign(cabin, req.body);
    const updatedCabin = await cabin.save();
    res.json(updatedCabin);
  } else {
    res.status(404);
    throw new Error("Cabin not found");
  }
});

// DELETE A CABIN
export const deleteCabin = asyncHandler(async (req, res) => {
  const cabin = await Cabin.findById(req.params.id);
  if (cabin) {
    await cabin.deleteOne();
    res.status(204).send();
  } else {
    res.status(404);
    throw new Error("Cabin not found");
  }
});
