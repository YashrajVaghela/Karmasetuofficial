const express = require("express");
const router = express.Router();
const notificationController = require("../controller/Notification.controller");

router.get("/notification/:id",notificationController.NotificationServices);
router.put("/accept/:Bid",notificationController.NotificationServicesAfterAccepted);

module.exports = router;