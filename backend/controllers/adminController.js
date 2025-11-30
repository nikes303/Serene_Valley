import asyncHandler from "express-async-handler";
import User from "../models/User.js";
import Cabin from "../models/Cabin.js";
import Booking from "../models/Booking.js";
// @desc    Create a new admin user
// @route   POST /api/admin/users
export const createAdmin = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body;
  const userExists = await User.findOne({ email });
  if (userExists) {
    res.status(400);
    throw new Error("User already exists");
  }
  const newUser = await User.create({ name, email, password, role: "admin" });
  res.status(201).json({
    _id: newUser._id,
    name: newUser.name,
    email: newUser.email,
    role: newUser.role,
  });
});

// @desc    Delete a user or admin
// @route   DELETE /api/admin/users/:id
export const deleteUser = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);
  if (user) {
    await user.deleteOne();
    res.status(204).send();
  } else {
    res.status(404);
    throw new Error("User not found");
  }
});

export const createBookingForUser = asyncHandler(async (req, res) => {
  // 👇 Log 1: Log the raw request body as soon as it arrives
  console.log("--- 1. Received Booking Request Body ---", req.body);

  const { name, email, cabinId, startDate, endDate, guestsCount } = req.body;

  // 2. Find or create the user
  let user = await User.findOne({ email });

  if (!user) {
    const randomPassword = Math.random().toString(36).slice(-8);
    console.log(
      `--- 2a. User not found for ${email}. Creating new user... ---`
    );
    user = await User.create({ name, email, password: randomPassword });
    console.log("--- 2b. New user created with ID:", user._id);
  } else {
    console.log("--- 2. Found existing user with ID:", user._id);
  }

  // 👇 Log the cabinId right before the query
  console.log("--- 3a. Attempting to find Cabin with ID:", cabinId);

  // 3. Get cabin details
  const cabin = await Cabin.findById(cabinId); // This is the suspected failure point

  // If the code reaches here, Cabin.findById succeeded
  console.log("--- 3b. Cabin.findById SUCCEEDED. Found Cabin:", cabin?._id);

  if (!cabin) {
    console.error("--- ERROR: Cabin not found after query for ID:", cabinId);
    res.status(404);
    throw new Error("Cabin not found");
  }
  console.log("--- 3c. Found Cabin Details:", {
    id: cabin._id,
    price: cabin.pricePerNight,
  });

  // 4. Calculate booking details
  const numNights = differenceInDays(new Date(endDate), new Date(startDate));
  if (numNights <= 0 || isNaN(numNights)) {
    console.error(
      "--- ERROR: Invalid date range calculation. numNights:",
      numNights
    ); // Log error
    res.status(400);
    throw new Error("Invalid date range");
  }
  const totalPrice = numNights * cabin.pricePerNight;
  // 👇 Log 4: Log calculated details
  console.log("--- 4. Calculated Booking Details:", { numNights, totalPrice });

  // 👇 Log 5: Log the final data JUST BEFORE creating the booking
  const bookingDataToCreate = {
    user: user._id,
    cabin: cabin._id,
    startDate,
    endDate,
    numNights,
    totalPrice,
    guestsCount, // Ensure this is a number
    status: "verified",
  };
  console.log(
    "--- 5. Data being sent to Booking.create(): ---",
    bookingDataToCreate
  );

  // 5. Create the booking
  const booking = await Booking.create(bookingDataToCreate);
  console.log("--- 6. Booking successfully created with ID:", booking._id); // Log success

  res.status(201).json(booking);
});
