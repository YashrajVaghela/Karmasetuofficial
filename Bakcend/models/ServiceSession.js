import mongoose from "mongoose";

const ServiceSessionSchema = new mongoose.Schema({
  bookingRequestId: { type: mongoose.Schema.Types.ObjectId, ref: "BookingRequest", required: true },
  startTime: { type: Date },
  endTime: { type: Date },
  totalAmount: { type: Number },
  isCompleted: { type: Boolean, default: false }
});

export default mongoose.model("ServiceSession", ServiceSessionSchema);
