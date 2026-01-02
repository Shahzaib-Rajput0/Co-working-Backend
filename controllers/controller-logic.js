const Booking = require("../models/booking-model");
const { format } = require("date-fns");
const { matchingDates } = require("../service/recursivedays");
const { dateoverlapcheck } = require("../service/dateoverlapcheck");

const createBooking = async (req, res) => {
  try {
    const {
      userName,
      userPhone,
      type,
      itemId,
      itemName,
      seats,
      startDate,
      endDate,
      recurringDays,
      pricePerDay,
      totalPrice,
      status,
    } = req.body || {};

    let bookingDates = [];
    if (
      !userName ||
      !userPhone ||
      !type ||
      !itemName ||
      !startDate ||
      !endDate
    ) {
      return res
        .status(400)
        .json({ message: "Please provide all required fields" });
    }

    if (recurringDays?.length > 0) {
      bookingDates = matchingDates(startDate, endDate, recurringDays);

      if (bookingDates.length === 0) {
        return res
          .status(400)
          .json({ message: "No matching days found in date range" });
      }

      for (const date of bookingDates) {
        const hasOverlap = await dateoverlapcheck({
          type,
          itemId,
          seats: seats || [],
          startDate: date,
          endDate: date,
        });

        if (hasOverlap) {
          return res.status(400).json({
            message: `Conflict on ${format(date, "EEEE, MMM d, yyyy")}`,
            conflictDate: date,
          });
        }
      }
    } else {
      const hasOverlap = await dateoverlapcheck({
        type,
        itemId,
        seats: seats || [],
        startDate,
        endDate,
      });

      if (hasOverlap) {
        return res
          .status(400)
          .json({ message: "This booking overlaps with an existing booking" });
      }
    }

    const booking = await Booking.create({
      userName,
      userPhone,
      type,
      itemId,
      itemName,
      seats,
      startDate,
      endDate,
      recurringDays,
      bookingDates,
      pricePerDay,
      totalPrice,
      status,
    });

    res.status(201).json(booking);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const getAllBookings = async (req, res) => {
  try {
    const bookings = await Booking.find();
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getBookingsByPhone = async (req, res) => {
  try {
    const { phone } = req.params;
    const bookings = await Booking.find({ userPhone: phone });
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteBooking = async (req, res) => {
  try {
    const { id } = req.params;
    const booking = await Booking.findByIdAndDelete(id);
    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }
    res.json({ message: "Booking deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createBooking,
  getAllBookings,
  getBookingsByPhone,
  deleteBooking,
};
