const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    serviceProvider: { type: mongoose.Schema.Types.ObjectId, ref: "ServiceProvider", required: true },
    status: { type: String, enum: ["Pending", "Accepted", "Completed", "Cancelled"], default: "Pending" },
    serviceDate: { type: Date, required: true },
    price: { type: Number, required: true },
    transactionId: { type: String },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Booking", bookingSchema);
