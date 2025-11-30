import mongoose from "mongoose";

const cabinSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    description: { type: String },
    pricePerNight: { type: Number, required: true },
    capacity: { type: Number, required: true },
    petsAllowed: { type: Boolean, default: false },
    images: [{ type: String }],
    status: {
      type: String,
      default: "available",
      enum: ["available", "not_available"],
    },
  },
  { timestamps: true }
);

const Cabin = mongoose.model("Cabin", cabinSchema);
export default Cabin;
