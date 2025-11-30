import mongoose from "mongoose";

const settingSchema = new mongoose.Schema(
  {
    minNights: { type: Number, default: 1 },
    maxNights: { type: Number, default: 30 },
    maxGuests: { type: Number, default: 5 },
    defaultPrice: { type: Number, default: 2000 },
    currency: { type: String, default: "INR" },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User", // Reference to the admin who set the settings
    },
  },
  { timestamps: true }
);

const Setting = mongoose.model("Setting", settingSchema);
export default Setting;
