const express = require("express");
const router = express.Router();
const paymentController = require("../controller/payment.Controller");
const UserAuth = require("../Middleware/UserAuth.Middleware");

// Payment Routes (user must be logged in)
router.post("/create-order", UserAuth.UserAuth, paymentController.createOrder);
router.post("/verify-payment", UserAuth.UserAuth, paymentController.verifyPayment);

module.exports = router;
