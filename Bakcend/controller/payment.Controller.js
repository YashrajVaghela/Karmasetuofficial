const Razorpay = require("razorpay");
const crypto = require("node:crypto");
const Booking = require("../models/BookingRequest");
const Payment = require("../models/Payment");
const ServiceProviderModel = require("../models/ServiceProvider");

const razorpay = new Razorpay({
  key_id: "rzp_test_yRMDkhTpavxga5",
  key_secret: "E3E0SBemg9rspZR2cCp5By9D",
});

const createOrder = async (req, res) => {
  const { amount, bookingId } = req.body;

  if (!amount || !bookingId) {
    return res.status(400).json({ error: "Amount and bookingId are required" });
  }

  const options = {
    amount: amount * 100,
    currency: "INR",
    receipt: `booking_${bookingId}`,
    payment_capture: 1,
  };

  try {
    const order = await razorpay.orders.create(options);
    res.status(200).json({ ...order, bookingId });
  } catch (err) {
    console.error("Order creation error:", err);
    res.status(500).json({ error: "Failed to create order" });
  }
};

const verifyPayment = async (req, res) => {
  const { paymentResponse, bookingData } = req.body;

  if (!paymentResponse || !bookingData) {
    return res.status(400).json({ error: "Payment response and booking data are required" });
  }

  const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = paymentResponse;
  const { userId, serviceProviderId, serviceDate, price, paymentMethod } = bookingData;

  if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature ||
      !userId || !serviceProviderId || !serviceDate || !price || !paymentMethod) {
    return res.status(400).json({ error: "Missing required payment or booking data" });
  }

  // Validate paymentMethod against the enum
  const validPaymentMethods = ["UPI", "Credit Card", "Debit Card", "Net Banking", "Cash"];
  if (!validPaymentMethods.includes(paymentMethod)) {
    return res.status(400).json({ error: "Invalid payment method" });
  }

  const expectedSignature = crypto
    .createHmac("sha256", "E3E0SBemg9rspZR2cCp5By9D")
    .update(razorpay_order_id + "|" + razorpay_payment_id)
    .digest("hex");

  if (expectedSignature !== razorpay_signature) {
    return res.status(400).json({ error: "Invalid payment signature" });
  }

  try {
    const serviceProvider = await ServiceProviderModel.findById(serviceProviderId);
    if (!serviceProvider || !serviceProvider.availability) {
      return res.status(400).json({ error: "Service provider not available" });
    }

    const newBooking = new Booking({
      user: userId,
      serviceProvider: serviceProviderId,
      status: "Pending",
      serviceDate,
      price,
      transactionId: razorpay_payment_id
    });
    
    const savedBooking = await newBooking.save();

    const payment = new Payment({
      user: userId,
      serviceProvider: serviceProviderId,
      booking: savedBooking._id,
      amount: price,
      status: "Completed", // Set to Completed since payment is verified
      paymentMethod: paymentMethod // Use the payment method from frontend
    });
    
    await payment.save();

    // Update booking status to "Confirmed"
    savedBooking.status = "Confirmed";
    await savedBooking.save();

    res.status(200).json({
      message: "Payment verified and booking confirmed",
      bookingId: savedBooking._id,
      paymentId: razorpay_payment_id
    });
  } catch (err) {
    console.error("Payment verification error:", err);
    res.status(500).json({ error: "Failed to process payment" });
  }
};

module.exports = { createOrder, verifyPayment };