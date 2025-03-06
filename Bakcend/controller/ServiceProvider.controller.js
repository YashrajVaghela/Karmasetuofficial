const { validationResult } = require("express-validator");
const ServiceProviderModel = require("../models/ServiceProvider");
const BlackListToken = require("../models/BlackListToken");
const { cloudinary } = require("../cloudConfig");
const fs = require("fs").promises;

module.exports.register = async function (req, res, next) {
  console.log(req.body);

  try {
    const { firstName, email, phone, password, location, service } = req.body;

    // Check if email already registered
    const existingSP = await ServiceProviderModel.findOne({ email });
    if (existingSP) {
      return res.status(400).json({ error: "Email already registered!" });
    }

    // Hash password
    const hashPassword = await ServiceProviderModel.hashPassword(password);

    // Upload and process profile image
    let profileImage = { filename: "", url: "" };
    if (req.file) {
      const result = await cloudinary.uploader.upload(req.file.path, {
        folder: "service_providers",
        transformation: [
          { width: 200, height: 200, crop: "fill" },
          { quality: "auto" },
        ],
      });
      profileImage = {
        filename: req.file.originalname,
        url: result.secure_url,
      };
      await fs.unlink(req.file.path);
    }

    // Create new service provider object
    const newSP = new ServiceProviderModel({
      firstName,
      email,
      phone,
      password: hashPassword,
      profileImage,
      location,
      service,
    });

    // Save to database and generate token
    const SPdb = await newSP.save();
    const token = await SPdb.generateAuthToken();
    res.cookie("token", token);

    res.status(200).json({ token, SPdb });
  } catch (e) {
    console.log(e);
    res.status(500).json({ error: "Internal Server Error", e });
  }
};

module.exports.login = async function (req, res, next) {
  try {
    const { email, password } = req.body;

    // Check if service provider exists
    const serviceProvider = await ServiceProviderModel.findOne({ email }).select(
      "+password"
    );
    if (!serviceProvider) {
      return res.status(400).json({ error: "Invalid email or password" });
    }

    // Verify password
    const isMatch = await serviceProvider.comparePassword(password);
    if (!isMatch) {
      return res.status(400).json({ error: "Invalid email or password" });
    }

    // Generate token
    const token = await serviceProvider.generateAuthToken();
    res.cookie("token", token);

    res.status(200).json({ token, serviceProvider });
  } catch (e) {
    console.log(e);
    res.status(500).json({ error: "Internal Server Error", e });
  }
};

module.exports.profile = async function (req, res, next) {
  try {
    // Fetch authenticated service provider
    const serviceProvider = req.serviceProvider;
    res.status(200).json({ serviceProvider });
  } catch (e) {
    console.log(e);
    res.status(500).json({ error: "Internal Server Error", e });
  }
};

module.exports.logout = async function (req, res, next) {
  try {
    const token =
      req.cookies.token || req.header("Authorization")?.replace("Bearer ", "");
    if (!token) {
      return res.status(401).json({ error: "Please login first" });
    }

    // Blacklist token and clear cookies
    await BlackListToken.create({ token });
    res.clearCookie("token");

    res
      .status(200)
      .json({ message: "Logged out successfully, token blacklisted" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};
