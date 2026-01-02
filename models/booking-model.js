const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema(
  {
    userName: {
      type: String,
      required: [true, "User name is required"],
    },
    userPhone: {
      type: String,
      required: [true, "User phone is required"],
    },
    type: {
      type: String,
      required: [true, "Type is required"],
      enum: ["TABLE", "CABIN", "PODCAST"],
    },
    itemId: {
      type: Number,
      required: [true, "Item ID is required"],
    },
    itemName: {
      type: String,
      required: [true, "Item name is required"],
    },
    seats: {
      type: [Number],
      default: [],
    },
    startDate: {
      type: Date,
      required: [true, "Start date is required"],
    },
    endDate: {
      type: Date,
      required: [true, "End date is required"],
    },
    recurringDays: {
      type: [String],
      default: [],
    },
    bookingDates: {
      type: [Date],
      default: [],
    },
    pricePerDay: {
      type: Number,
      default: 0,
    },
    totalPrice: {
      type: Number,
      default: 0,
    },
    status: {
      type: String,
      enum: ["active", "completed"],
      default: "active",
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Booking", bookingSchema);
