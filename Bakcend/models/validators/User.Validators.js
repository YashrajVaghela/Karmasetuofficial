const { body, validationResult } = require("express-validator");

// Rules for user signup (field names match the signup form)
module.exports.userValidationRules = [
  body("firstName").trim().notEmpty().withMessage("First name is required"),
  body("email").trim().toLowerCase().isEmail().withMessage("Invalid email format"),
  body("phone")
    .trim()
    .matches(/^[6-9]\d{9}$/)
    .withMessage("Phone number must be a valid 10 digit Indian mobile number"),
  body("password")
    .isLength({ min: 6 })
    .withMessage("Password must be at least 6 characters long"),
  body("State").trim().notEmpty().withMessage("State is required"),
  body("District").trim().notEmpty().withMessage("District is required"),
  body("Local").trim().notEmpty().withMessage("City is required"),
  body("latitude").optional({ values: "falsy" }).isFloat({ min: -90, max: 90 }).withMessage("Invalid latitude"),
  body("longitude").optional({ values: "falsy" }).isFloat({ min: -180, max: 180 }).withMessage("Invalid longitude"),
];

// Rules for login (users and service providers)
module.exports.userValidationRulesLogin = [
  body("email").trim().toLowerCase().isEmail().withMessage("Invalid email format"),
  body("password").notEmpty().withMessage("Password is required"),
];

// Put this after the rules: it stops the request if any rule failed
module.exports.checkValidation = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ error: errors.array()[0].msg });
  }
  next();
};
