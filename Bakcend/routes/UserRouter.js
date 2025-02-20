const express = require("express");
const passport = require("passport");
const User = require("../models/User");

const router = express.Router();

// REGISTER Route
router.post("/register", async (req, res, next) => {
  try {
    const { name, email, password, phone, role, location } = req.body;
    const newUser = new User({ username: email, name, email, phone, role, location });

    const registeredUser = await User.register(newUser, password);
    req.login(registeredUser, (err) => {
      if (err) return next(err);
      res.json({ success: true, message: "User registered successfully", user: registeredUser });
    });
  } catch (err) {
    console.error(err);
    res.status(400).json({ success: false, message: "Error registering user", error: err.message });
  }
});

// LOGIN Route
router.post("/login", passport.authenticate("local"), (req, res) => {
  res.json({ success: true, message: "User logged in successfully", user: req.user });
});

// LOGOUT Route
router.post("/logout", (req, res, next) => {
  req.logout((err) => {
    if (err) return next(err);
    res.json({ success: true, message: "User logged out successfully" });
  });
});

// CHECK AUTH STATUS Route (Optional)
router.get("/status", (req, res) => {
  if (req.isAuthenticated()) {
    res.json({ authenticated: true, user: req.user });
  } else {
    res.json({ authenticated: false });
  }
});

module.exports = router;
