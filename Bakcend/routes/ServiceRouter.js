const express = require("express");
const router = express.Router();
const ServiceProviderController = require("../controller/ServiceProvider.controller");
const ServiceProviderValidator = require("../models/validators/ServiceProvider.validators");
const { checkValidation } = require("../models/validators/User.Validators");
const ServiceProviderAuth = require("../Middleware/ServiceProviderAuth.MiddleWare");
const multer = require("multer");
const { storage } = require("../cloudConfig");
const Uploads = multer({ storage });

// multer must run first so req.body is filled before validation
router.post(
  "/register",
  Uploads.single("file"),
  ServiceProviderValidator.serviceProviderValidationRules,
  checkValidation,
  ServiceProviderController.register
);
router.post(
  "/login",
  ServiceProviderValidator.serviceProviderValidationRulesLogin,
  checkValidation,
  ServiceProviderController.login
);
router.get("/prof2", ServiceProviderAuth.ServiceProviderAuth, ServiceProviderController.prof2);
router.get("/profile/:id", ServiceProviderController.profile);
router.post("/add-service", ServiceProviderController.addService);
router.get("/get-service/:id", ServiceProviderController.getService);
router.get("/get-services", ServiceProviderController.getServices);
router.get("/service-providers", ServiceProviderController.getAllServiceProviders);
router.post("/logout", ServiceProviderController.logout);

module.exports = router;
