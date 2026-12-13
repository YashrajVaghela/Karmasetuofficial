const Razorpay = require("razorpay");
const crypto = require("node:crypto");
const Booking = require("../models/BookingRequest");
const Payment = require("../models/Payment");

// Keys come from the .env file (never write keys inside code)
function getRazorpay() {
  return new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID,
    key_secret: process.env.RAZORPAY_KEY_SECRET,
  });
}

// Step 1: create a Razorpay order for an accepted booking
const createOrder = async (req, res) => {
  try {
    const { bookingId } = req.body;
    const booking = await Booking.findOne({ _id: bookingId, user: req.User._id });

    if (!booking) {
      return res.status(404).json({ error: "Booking not found" });
    }
    if (booking.status !== "Accepted") {
      return res.status(400).json({ error: "You can pay only after the provider accepts" });
    }
    if (booking.paymentStatus === "Paid") {
      return res.status(400).json({ error: "This booking is already paid" });
    }

    const order = await getRazorpay().orders.create({
      amount: Math.round(booking.price * 100), // Razorpay uses paise
      currency: "INR",
      receipt: `booking_${booking._id}`,
    });

    // key_id is public, the browser needs it to open the Razorpay popup
    res.status(200).json({ order, key: process.env.RAZORPAY_KEY_ID, bookingId: booking._id });
  } catch (err) {
    console.error("Order creation error:", err);
    if (err.statusCode === 401) {
      return res.status(500).json({
        error: "Razorpay keys are wrong. Put your own RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET in Bakcend/.env",
      });
    }
    res.status(500).json({ error: "Failed to create order" });
  }
};

// Step 2: check the payment signature and mark the booking as paid
const verifyPayment = async (req, res) => {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature, bookingId } = req.body;

    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature || !bookingId) {
      return res.status(400).json({ error: "Missing payment data" });
    }

    const expectedSignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
      .update(razorpay_order_id + "|" + razorpay_payment_id)
      .digest("hex");

    if (expectedSignature !== razorpay_signature) {
      return res.status(400).json({ error: "Invalid payment signature" });
    }

    const booking = await Booking.findOne({ _id: bookingId, user: req.User._id });
    if (!booking) {
      return res.status(404).json({ error: "Booking not found" });
    }

    booking.paymentStatus = "Paid";
    booking.transactionId = razorpay_payment_id;
    await booking.save();

    await Payment.create({
      user: booking.user,
      serviceProvider: booking.serviceProvider,
      booking: booking._id,
      amount: booking.price,
      status: "Completed",
      paymentMethod: "Online",
    });

    res.status(200).json({ message: "Payment successful", bookingId: booking._id });
  } catch (err) {
    console.error("Payment verification error:", err);
    res.status(500).json({ error: "Failed to process payment" });
  }
};

module.exports = { createOrder, verifyPayment };
