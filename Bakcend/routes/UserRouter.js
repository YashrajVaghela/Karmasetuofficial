const express = require("express");
const router = express.Router();
const UserController = require("../controller/User.controller");
const UserValidator = require("../models/validators/User.Validators");
const UserAuth = require("../Middleware/UserAuth.Middleware");
const multer = require("multer");
const { storage } = require("../cloudConfig");
const Uploads = multer({ storage });

// multer must run first so req.body is filled before validation
router.post(
  "/register",
  Uploads.single("file"),
  UserValidator.userValidationRules,
  UserValidator.checkValidation,
  UserController.register
);
router.post(
  "/login",
  UserValidator.userValidationRulesLogin,
  UserValidator.checkValidation,
  UserController.login
);
router.get("/profile", UserAuth.UserAuth, UserController.profile);
router.get("/user-profile/:id", UserController.get_user_profile);

module.exports = router;
