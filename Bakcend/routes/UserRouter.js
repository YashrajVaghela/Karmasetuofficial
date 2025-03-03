const express = require("express");
const router = express.Router()
const UserController = require("../controller/User.controller")
const UserValidator = require("../models/validators/User.Validators")
const UserAuth = require("../Middleware/UserAuth.Middleware")
const multer = require("multer");
const { storage } = require("../cloudConfig");
const Uploads = multer({ storage });
router.post("/register",Uploads.single("file"),UserController.register)
router.post("/login1",UserValidator.userValidationRulesLogin,UserController.login)
router.get("/profile",UserAuth.UserAuth,UserController.profile)
router.post("/logout",UserController.logout)
module.exports = router;

// UserValidator.userValidationRules

