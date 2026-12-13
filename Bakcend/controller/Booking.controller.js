const Booking = require("../models/BookingRequest");
const Notification = require("../models/Notification");
const ServiceProviderModel = require("../models/ServiceProvider");

// Logged-in user books a service provider.
// Creates ONE booking and ONE notification for the provider.
const BookMyService = async (req, res) => {
  try {
    const user = req.User; // set by UserAuth middleware
    const { serviceProvider, serviceDate, serviceTime, duration } = req.body;

    if (!serviceProvider || !serviceDate || !serviceTime) {
      return res.status(400).json({ error: "Provider, date and time are required" });
    }

    const provider = await ServiceProviderModel.findById(serviceProvider);
    if (!provider) {
      return res.status(404).json({ error: "Service Provider not found" });
    }
    if (!provider.availability) {
      return res.status(400).json({ error: "Service Provider not available" });
    }

    // Price is calculated here (not trusted from the browser)
    let hours = Number(duration) || 1;
    let price = provider.service.price;
    if (provider.service.pricingModel === "Hourly") {
      price = provider.service.price * hours;
    } else {
      hours = 1;
    }

    const booking = await Booking.create({
      user: user._id,
      serviceProvider: provider._id,
      status: "Pending",
      serviceDate,
      serviceTime,
      duration: hours,
      price,
    });

    await Notification.create({
      User: user._id,
      ServiceProvider: provider._id,
      Booking: booking._id,
      message: `${user.fullname.firstName} ${user.fullname.lastName || ""} wants to book you on ${serviceDate} at ${serviceTime}`,
    });

    res.status(200).json({
      message: "Booking request sent to service provider",
      bookingId: booking._id,
      price,
    });
  } catch (e) {
    console.error("Booking error:", e);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

// All bookings of the logged-in user (newest first)
const MyBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.User._id })
      .populate("serviceProvider", "firstName lastName phone service Address")
      .sort({ createdAt: -1 });
    res.status(200).json({ bookings });
  } catch (e) {
    console.error("My bookings error:", e);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

module.exports = { BookMyService, MyBookings };
