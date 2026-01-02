const express = require("express");
const router = express.Router();
const {
  createBooking,
  getAllBookings,
  getBookingsByPhone,
  deleteBooking,
} = require("../controllers/controller-logic");

router.post("/", createBooking);
router.get("/", getAllBookings);
router.get("/user/:phone", getBookingsByPhone);
router.delete("/:id", deleteBooking);

module.exports = router;
