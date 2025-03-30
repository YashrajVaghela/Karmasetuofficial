const express = require("express");
const router = express.Router();
const BookingController = require("../controller/Booking.controller");

router.post(
  "/book-my-service",
  BookingController.BookMyService
);

module.exports = router;