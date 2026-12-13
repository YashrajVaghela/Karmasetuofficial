const UserModel = require("../models/User");
const ServiceProviderModel = require("../models/ServiceProvider");
const { cloudinary } = require("../cloudConfig");
const fs = require("fs").promises;

// Remove the password before sending a user to the browser
function withoutPassword(doc) {
  const obj = doc.toObject();
  delete obj.password;
  return obj;
}

module.exports.register = async function (req, res) {
  try {
    const { firstName, lastName, email, phone, password, State, District, Local, latitude, longitude } = req.body;

    // Email must not be used by a user or a service provider
    const existingUser = await UserModel.findOne({ email });
    const existingSP = await ServiceProviderModel.findOne({ email });
    if (existingUser || existingSP) {
      return res.status(400).json({ error: "Email already registered!" });
    }

    const hashPassword = await UserModel.hashPassword(password);

    let profileImage = { filename: "", url: "" };
    if (req.file) {
      const result = await cloudinary.uploader.upload(req.file.path, {
        folder: "users",
        transformation: [{ width: 200, height: 200, crop: "fill" }, { quality: "auto" }],
      });
      profileImage = { filename: req.file.originalname, url: result.secure_url };
      await fs.unlink(req.file.path);
    }

    const newUser = new UserModel({
      fullname: { firstName, lastName },
      email,
      phone,
      password: hashPassword,
      profileImage,
      location: { latitude, longitude },
      Address: { State, District, Local },
    });

    const savedUser = await newUser.save();
    const token = savedUser.generateAuthToken();
    res.cookie("token", token);
    res.status(200).json({ token, User: withoutPassword(savedUser) });
  } catch (e) {
    console.log(e);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

module.exports.login = async function (req, res) {
  try {
    const { email, password } = req.body;
    const user = await UserModel.findOne({ email }).select("+password");
    if (!user) {
      return res.status(400).json({ error: "Invalid email or password" });
    }
    // comparepassword is async, so we must "await" it
    const isMatch = await user.comparepassword(password);
    if (!isMatch) {
      return res.status(400).json({ error: "Invalid email or password" });
    }

    const token = user.generateAuthToken();
    res.cookie("token", token);
    res.status(200).json({ token, User: withoutPassword(user) });
  } catch (e) {
    console.log(e);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

module.exports.profile = async function (req, res) {
  // req.User is set by the UserAuth middleware
  if (!req.User) {
    return res.status(404).json({ error: "User not found" });
  }
  res.status(200).json({ user: req.User });
};

module.exports.get_user_profile = async function (req, res) {
  try {
    const user = await UserModel.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }
    res.status(200).json({ user });
  } catch (e) {
    console.log(e);
    res.status(404).json({ error: "User not found" });
  }
};
