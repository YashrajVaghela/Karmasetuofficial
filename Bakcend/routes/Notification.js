const express = require("express");
const router = express.Router();
const notificationController = require("../controller/Notification.controller");
const ServiceProviderAuth = require("../Middleware/ServiceProviderAuth.MiddleWare");

// Only the logged-in service provider can see / answer their own requests
router.get(
  "/notification/:id",
  ServiceProviderAuth.ServiceProviderAuth,
  notificationController.NotificationServices
);
router.put(
  "/accept/:Bid",
  ServiceProviderAuth.ServiceProviderAuth,
  notificationController.NotificationServicesAfterAccepted
);
router.put(
  "/reject/:Bid",
  ServiceProviderAuth.ServiceProviderAuth,
  notificationController.NotificationServicesAfterRejected
);

module.exports = router;
