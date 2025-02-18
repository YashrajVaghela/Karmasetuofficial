const mongoose = require('mongoose');

const ServiceProviderSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, unique: true },
  serviceId: { type: mongoose.Schema.Types.ObjectId, ref: "Service", required: true },
  hourlyRate: { type: Number, required: true },
  location: { type: String, required: true },
  review:[{
    type:mongoose.Schema.Types.ObjectId,
    ref:"review",
  }],
  createdAt: { type: Date, default: Date.now }
});

module.exports = new mongoose.model("ServiceProvider", ServiceProviderSchema);
