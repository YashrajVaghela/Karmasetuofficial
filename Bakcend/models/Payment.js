const mongoose = require('mongoose');


const PaymentSchema = new mongoose.Schema({
  serviceSessionId: { type: mongoose.Schema.Types.ObjectId, ref: "ServiceSession", required: true },
  customerId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  serviceProviderId: { type: mongoose.Schema.Types.ObjectId, ref: "ServiceProvider", required: true },
  amount: { type: Number, required: true },
  paymentStatus: { type: String, enum: ["pending", "paid"], default: "pending" },
  paymentDate: { type: Date }
});

module.exports = new mongoose.model("Payment", PaymentSchema);
