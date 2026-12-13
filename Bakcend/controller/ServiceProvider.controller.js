const ServiceProviderModel = require("../models/ServiceProvider");
const UserModel = require("../models/User");
const Service = require("../models/Service");
const BlackListToken = require("../models/BlackListToken");
const servicesData = require("../init/servicesData");
const { cloudinary } = require("../cloudConfig");
const fs = require("fs").promises;

// Remove the password before sending a provider to the browser
function withoutPassword(doc) {
  const obj = doc.toObject();
  delete obj.password;
  return obj;
}

module.exports.register = async function (req, res) {
  try {
    const {
      firstName, lastName, email, phone, password,
      State, District, Local, experience,
      latitude, longitude,
      serviceName, pricingModel, price,
    } = req.body;

    // Email must not be used by a user or a service provider
    const existingSP = await ServiceProviderModel.findOne({ email });
    const existingUser = await UserModel.findOne({ email });
    if (existingSP || existingUser) {
      return res.status(400).json({ error: "Email already registered!" });
    }

    const hashPassword = await ServiceProviderModel.hashPassword(password);

    let profileImage = { filename: "", url: "" };
    if (req.file) {
      const result = await cloudinary.uploader.upload(req.file.path, {
        folder: "service_providers",
        transformation: [{ width: 200, height: 200, crop: "fill" }, { quality: "auto" }],
      });
      profileImage = { filename: req.file.originalname, url: result.secure_url };
      await fs.unlink(req.file.path);
    }

    const newSP = new ServiceProviderModel({
      firstName,
      lastName,
      email,
      phone,
      password: hashPassword,
      profileImage,
      location: { latitude, longitude },
      experience,
      Address: { State, District, Local },
      service: { name: serviceName, pricingModel, price },
    });

    const savedSP = await newSP.save();

    // Add this provider to the list of providers of their service
    await Service.updateOne({ name: serviceName }, { $addToSet: { providers: savedSP._id } });

    const token = savedSP.generateAuthToken();
    res.cookie("token", token);
    res.status(200).json({ token, SPdb: withoutPassword(savedSP) });
  } catch (e) {
    console.log(e);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

module.exports.login = async function (req, res) {
  try {
    const { email, password } = req.body;

    const serviceProvider = await ServiceProviderModel.findOne({ email }).select("+password");
    if (!serviceProvider) {
      return res.status(400).json({ error: "Invalid email or password" });
    }

    const isMatch = await serviceProvider.comparePassword(password);
    if (!isMatch) {
      return res.status(400).json({ error: "Invalid email or password" });
    }

    const token = serviceProvider.generateAuthToken();
    res.cookie("token", token);
    res.status(200).json({ token, serviceProvider: withoutPassword(serviceProvider) });
  } catch (e) {
    console.log(e);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

// Logged-in provider (req.serviceProvider is set by ServiceProviderAuth)
module.exports.prof2 = async function (req, res) {
  if (!req.serviceProvider) {
    return res.status(404).json({ error: "serviceProvider not found" });
  }
  res.status(200).json({ serviceProvider: req.serviceProvider });
};

// Public profile of any provider
module.exports.profile = async function (req, res) {
  try {
    const sp = await ServiceProviderModel.findById(req.params.id);
    if (!sp) {
      return res.status(404).json({ error: "Service provider not found" });
    }
    res.status(200).json({ sp });
  } catch (e) {
    console.log(e);
    res.status(404).json({ error: "Service provider not found" });
  }
};

module.exports.getAllServiceProviders = async function (req, res) {
  try {
    const serviceProviders = await ServiceProviderModel.find();
    res.status(200).json({ serviceProviders });
  } catch (e) {
    console.log(e);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

module.exports.logout = async function (req, res) {
  try {
    const token = req.cookies.token || req.header("Authorization")?.replace("Bearer ", "");
    if (!token) {
      return res.status(401).json({ error: "Please login first" });
    }
    await BlackListToken.create({ token });
    res.clearCookie("token");
    res.status(200).json({ message: "Logged out successfully, token blacklisted" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

// Adds all services to the database (only if they are not there yet)
module.exports.addService = async function (req, res) {
  try {
    const count = await Service.countDocuments();
    if (count > 0) {
      return res.status(200).json({ message: "Services already added", count });
    }
    const result = await Service.insertMany(servicesData);
    res.status(200).json({ message: "Services added", count: result.length });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

module.exports.getServices = async function (req, res) {
  try {
    const result = await Service.find();
    res.status(200).json({ result });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

module.exports.getService = async function (req, res) {
  try {
    const service = await Service.findById(req.params.id).populate("providers");
    if (!service) {
      return res.status(404).json({ error: "Service not found" });
    }
    res.status(200).json({ service });
  } catch (error) {
    console.error("Error fetching service:", error.message);
    res.status(404).json({ error: "Service not found" });
  }
};
