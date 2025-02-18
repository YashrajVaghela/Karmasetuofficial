const mongoose = require('mongoose');


const BookingRequestSchema = new mongoose.Schema({
  customerId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  serviceProviderId: { type: mongoose.Schema.Types.ObjectId, ref: "ServiceProvider", required: true },
  status: { type: String, enum: ["pending", "accepted", "rejected", "completed"], default: "pending" },
  requestedAt: { type: Date, default: Date.now }
});

module.exports = new mongoose.model("BookingRequest", BookingRequestSchema);
