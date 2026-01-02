const Booking = require("../models/booking-model");

const dateoverlapcheck = async ({
  type,
  itemId,
  seats,
  startDate,
  endDate,
}) => {
  const start = new Date(startDate);
  const end = new Date(endDate);

  const overlappingBookings = await Booking.find({
    type,
    itemId,
    status: "active",
    $or: [
      {
        bookingDates: { $size: 0 },
        startDate: { $lte: end },
        endDate: { $gte: start },
      },
      { bookingDates: { $elemMatch: { $gte: start, $lte: end } } },
    ],
  });

  if (overlappingBookings.length === 0) return false;

  if (type !== "TABLE") return true;

  return overlappingBookings.some((booking) =>
    booking.seats?.some((seat) => seats.includes(seat))
  );
};

module.exports = { dateoverlapcheck };
