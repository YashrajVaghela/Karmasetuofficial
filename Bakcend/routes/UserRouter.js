const express = require("express");
const router = express.Router()
const UserController = require("../controller/User.controller")
const UserValidator = require("../models/validators/User.Validators")
const UserAuth = require("../Middleware/UserAuth.Middleware")
router.post("/register",UserValidator.userValidationRules,UserController.register)
router.post("/login1",UserValidator.userValidationRulesLogin,UserController.login)
router.get("/profile",UserAuth.UserAuth,UserController.profile)
router.post("/logout",UserController.logout)
module.exports = router;