const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    serviceProvider: { type: mongoose.Schema.Types.ObjectId, ref: "ServiceProvider", required: true },
    status: {
      type: String,
      enum: ["Pending", "Accepted", "Rejected", "Ongoing", "Completed"],
      default: "Pending",
    },
    serviceDate: { type: Date },
    serviceTime: { type: String }, // like "14:30"
    duration: { type: Number, default: 1 }, // hours (for Hourly pricing)
    price: { type: Number },
    paymentStatus: { type: String, enum: ["Unpaid", "Paid"], default: "Unpaid" },
    transactionId: { type: String },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Booking", bookingSchema);
