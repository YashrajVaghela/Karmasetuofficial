const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    serviceProvider: { type: mongoose.Schema.Types.ObjectId, ref: "ServiceProvider", required: true },
    status: { type: String, enum: ["Pending", "Accepted","Ongoing" ,"Completed"], default: "Pending" },
    serviceDate: { type: Date},
    serviceTime: { type: Date },
    price: { type: Number },
    transactionId: { type: String },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Booking", bookingSchema);
