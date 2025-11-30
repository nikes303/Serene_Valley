import asyncHandler from "express-async-handler";
import User from "../models/User.js";
import Cabin from "../models/Cabin.js";
import Booking from "../models/Booking.js";
import Setting from "../models/Settings.js";
import { users } from "../data/data-users.js";
import { cabins } from "../data/data-cabins.js";
import { bookings as sampleBookings } from "../data/data-bookings.js"; // Renamed to avoid conflict
import { subtractDates } from "../utils/helpers.js";
import bcrypt from "bcryptjs";

export const seedDatabase = asyncHandler(async (req, res) => {
  // 1. Clear existing data
  await Booking.deleteMany({});
  await Cabin.deleteMany({});
  await User.deleteMany({});
  await Setting.deleteMany({});

  const usersWithHashedPasswords = await Promise.all(
    users.map(async (user) => {
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(user.password, salt);
      return {
        ...user,
        password: hashedPassword,
      };
    })
  );

  // 2. Create users and cabins
  const createdUsers = await User.insertMany(usersWithHashedPasswords);
  const createdCabins = await Cabin.insertMany(cabins);

  // 4. Create settings
  const adminUser = createdUsers.find((user) => user.role === "admin");
  await Setting.create({ createdBy: adminUser._id });

  // 5. Create bookings with correct relationships and calculated fields
  const finalBookings = sampleBookings.map((booking) => {
    // Safely find the cabin and user
    const cabin = createdCabins[booking.cabinId - 1];
    const user = createdUsers[booking.userId - 1];

    // Calculate nights and price
    const numNights = subtractDates(booking.startDate, booking.endDate);
    const totalPrice = numNights * cabin.pricePerNight;

    return {
      user: user._id,
      cabin: cabin._id,
      startDate: booking.startDate,
      endDate: booking.endDate,
      note: booking.note,
      guestsCount: booking.guestsCount,
      totalPrice,
      status: "verified",
    };
  });

  await Booking.insertMany(finalBookings);

  res.status(200).json({ message: "Database seeded successfully!" });
});
