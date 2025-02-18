import mongoose from "mongoose";

const BookingRequestSchema = new mongoose.Schema({
  customerId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  serviceProviderId: { type: mongoose.Schema.Types.ObjectId, ref: "ServiceProvider", required: true },
  status: { type: String, enum: ["pending", "accepted", "rejected", "completed"], default: "pending" },
  requestedAt: { type: Date, default: Date.now }
});

export default mongoose.model("BookingRequest", BookingRequestSchema);
