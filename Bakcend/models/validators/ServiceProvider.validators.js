const { body } = require("express-validator");
const { userValidationRules, userValidationRulesLogin } = require("./User.Validators");

// Service provider signup = user signup rules + service details
module.exports.serviceProviderValidationRules = [
  ...userValidationRules,
  body("experience").isInt({ min: 0 }).withMessage("Experience must be a number of years"),
  body("serviceName").trim().notEmpty().withMessage("Service name is required"),
  body("pricingModel").isIn(["Hourly", "Fixed"]).withMessage("Pricing model must be Hourly or Fixed"),
  body("price").isFloat({ min: 0 }).withMessage("Price must be a positive number"),
];

module.exports.serviceProviderValidationRulesLogin = userValidationRulesLogin;
