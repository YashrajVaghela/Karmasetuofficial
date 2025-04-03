const Booking = require('../models/BookingRequest');
const User = require('../models/User');
const ServiceProviderModel = require('../models/ServiceProvider');

const BookMyService = async (req, res) => {
  try {
    const { user, serviceProvider, serviceDate, price } = req.body;
    
    const request_user = await User.findById(user);
    const service_provider = await ServiceProviderModel.findById(serviceProvider);
    
    if (!request_user || !service_provider) {
      return res.status(404).json({ error: "User or Service Provider not found" });
    }
    if (!service_provider.availability) {
      return res.status(400).json({ error: "Service Provider not available" });
    }

    const newBooking = new Booking({
      user: request_user._id,
      serviceProvider: service_provider._id,
      status: "Pending",
      serviceDate,
      price
    });

    const savedBooking = await newBooking.save();
    res.status(200).json({ 
      message: "Booking created successfully",
      bookingId: savedBooking._id 
    });
  } catch (e) {
    console.error("Booking error:", e);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

module.exports = { BookMyService };