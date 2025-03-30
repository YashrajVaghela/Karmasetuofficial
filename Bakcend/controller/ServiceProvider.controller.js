const { validationResult } = require("express-validator");
const ServiceProviderModel = require("../models/ServiceProvider");
const sm = require("../models/Service");
const BlackListToken = require("../models/BlackListToken");
const { cloudinary } = require("../cloudConfig");
const fs = require("fs").promises;

module.exports.register = async function (req, res, next) {
  // console.log(req.body);

  try {
    const { firstName,lastName, email, phone, password,State,District,Local,experience, location ,serviceName,pricingModel, price } = req.body;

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
      
    const service={
      name:serviceName,
      pricingModel,
      price
   }
    const Address={
       State,
       District,
       Local
    }
    // Create new service provider object
    const newSP = new ServiceProviderModel({
      firstName,
      lastName,
      email,
      phone,
      password: hashPassword,
      profileImage,
      location,
      experience,
      Address,
      service,
    });

    // Save to database and generate token
    const SPdb = await newSP.save();
    const foraddservice = await sm.findOneAndUpdate(
      { name: serviceName },  // Find the service by name
      { $push: { providers: SPdb._id } },  // Push the new provider's ID into the providers array
      { new: true, useFindAndModify: false }  // Return the updated document
  );
    if(foraddservice){
       foraddservice.providers.push(SPdb._id);
    }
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
    const id = req.params.id;
    const sp = await ServiceProviderModel.findById(id);
    res.status(200).json({ sp });
  } catch (e) {
    console.log(e);
    res.status(500).json({ error: "Internal Server Error", e });
  }
};

module.exports.getAllServiceProviders = async function (req,res,next) {
  try{
     let serviceProviders = await ServiceProviderModel.find();
     res.status(200).json({ serviceProviders });
     
  }catch (e) {
    console.log(e);
    res.status(500).json({ error: "Internal Server Error", e });
  }
}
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

// for add new service
module.exports.addService= async(req,res,next)=>{

};

//for geting servic
module.exports.getServices= async(req,res,next)=>{
  
 try {
   const  result = await sm.find();
   res.status(200).json({result});
 } catch (error) {
   console.error(error);
   res.status(500).json({ error: "Internal Server Error" });
 }
}
module.exports.getService= async(req,res,next)=>{
  const id = req.params.id;

  try {
    const service = await sm.findById(id).populate("providers");

    if (!service) {
      return res.status(404).json({ error: "Service not found" });
    }

    res.status(200).json({ service });
  } catch (error) {
    console.error("Error fetching service:", error.message);
    res.status(500).json({ error: "Internal Server Error" });
  }
}