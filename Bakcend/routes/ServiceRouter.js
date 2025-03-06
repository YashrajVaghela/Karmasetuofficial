const express = require("express");
const router = express.Router();
const ServiceProviderController = require("../controller/ServiceProvider.controller");
const ServiceProviderValidator = require("../models/validators/ServiceProvider.validators");
const ServiceProviderAuth = require("../Middleware/ServiceProviderAuth.MiddleWare");
const multer = require("multer");
const { storage } = require("../cloudConfig");
const Uploads = multer({ storage });

router.post(
  "/register",
  ServiceProviderValidator.serviceProviderValidationRules,
  Uploads.single("file"),

  ServiceProviderController.register
);
router.post(
  "/login",
  ServiceProviderValidator.serviceProviderValidationRulesLogin,
  ServiceProviderController.login
);
router.get(
  "/profile",
  ServiceProviderAuth.ServiceProviderAuth,
  ServiceProviderController.profile
);
router.post("/logout", ServiceProviderController.logout);

module.exports = router;
//,Uploads.single("ServiceProvider[profileImage]")
