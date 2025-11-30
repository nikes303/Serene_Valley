// In models/Booking.js - Update the schema
import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    cabin: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Cabin",
      required: true,
    },
    startDate: { type: Date, required: true },
    endDate: { type: Date, required: true },
    guestsCount: {
      type: Number,
      required: true,
      min: 1,
    },
    numNights: {
      // ADD THIS FIELD
      type: Number,
      required: true,
    },
    totalPrice: {
      type: Number,
      required: true,
    },
    note: { type: String },
    status: {
      type: String,
      enum: [
        "pending",
        "verified",
        "declined",
        "checked-in",
        "checked-out",
        "cancelled",
      ],
      default: "pending",
    },
  },
  { timestamps: true }
);

const Booking = mongoose.model("Booking", bookingSchema);
export default Booking;
