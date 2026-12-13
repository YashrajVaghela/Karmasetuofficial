const express = require("express");
const router = express.Router();
const BookingController = require("../controller/Booking.controller");
const UserAuth = require("../Middleware/UserAuth.Middleware");

// Only a logged-in user can book or see their bookings
router.post("/book-my-service", UserAuth.UserAuth, BookingController.BookMyService);
router.get("/my-bookings", UserAuth.UserAuth, BookingController.MyBookings);

module.exports = router;
