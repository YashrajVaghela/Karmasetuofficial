const mongoose = require('mongoose');


const ServiceSessionSchema = new mongoose.Schema({
  bookingRequestId: { type: mongoose.Schema.Types.ObjectId, ref: "BookingRequest", required: true },
  startTime: { type: Date },
  endTime: { type: Date },
  totalAmount: { type: Number },
  isCompleted: { type: Boolean, default: false }
});

module.exports = new mongoose.model("ServiceSession", ServiceSessionSchema);
