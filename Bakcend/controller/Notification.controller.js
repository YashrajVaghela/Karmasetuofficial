const Notification = require("../models/Notification");
const Booking = require("../models/BookingRequest");

// All booking requests of the logged-in service provider
module.exports.NotificationServices = async (req, res) => {
  try {
    const myId = req.serviceProvider._id.toString();
    if (req.params.id !== myId) {
      return res.status(403).json({ error: "You can only see your own requests" });
    }

    const response = await Notification.find({ ServiceProvider: myId })
      .populate("User", "fullname phone email Address location")
      .populate("Booking")
      .sort({ createdAt: -1 });

    res.status(200).json({ response });
  } catch (e) {
    console.error("Notification error:", e);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

// Change booking status and delete its notification.
// Used by both "accept" and "reject".
async function answerRequest(req, res, newStatus) {
  try {
    const Bid = req.params.Bid; // Booking ID from URL
    const { id } = req.body; // Notification ID from body

    if (!Bid || !id) {
      return res.status(400).json({ error: "Booking ID and Notification ID are required" });
    }

    // Only the provider of this booking can answer it
    const booking = await Booking.findOne({ _id: Bid, serviceProvider: req.serviceProvider._id });
    if (!booking) {
      return res.status(404).json({ error: "Booking not found" });
    }

    booking.status = newStatus;
    await booking.save();
    await Notification.findOneAndDelete({ _id: id, ServiceProvider: req.serviceProvider._id });

    res.status(200).json({ message: `Booking ${newStatus.toLowerCase()}`, booking });
  } catch (e) {
    console.error("Notification error:", e);
    res.status(500).json({ error: "Internal Server Error" });
  }
}

module.exports.NotificationServicesAfterAccepted = (req, res) => answerRequest(req, res, "Accepted");
module.exports.NotificationServicesAfterRejected = (req, res) => answerRequest(req, res, "Rejected");
