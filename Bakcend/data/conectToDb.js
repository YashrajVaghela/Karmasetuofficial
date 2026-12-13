const mongoose = require("mongoose");
// Some Windows/ISP DNS servers can't look up Atlas "mongodb+srv" addresses,
// so we use Google and Cloudflare DNS instead
require("dns").setServers(["8.8.8.8", "1.1.1.1"]);
const Service = require("../models/Service");
const ServiceProvider = require("../models/ServiceProvider");
const servicesData = require("../init/servicesData");

const MONGO_URL = process.env.MONGO_URL || "mongodb://127.0.0.1:27017/KarmaSetuV";

// If the services collection is empty, add all services
// and link every existing provider to its service.
async function seedServices() {
  const count = await Service.countDocuments();
  if (count > 0) return;

  await Service.insertMany(servicesData);

  const providers = await ServiceProvider.find({}, "_id service.name");
  for (const p of providers) {
    await Service.updateOne(
      { name: p.service.name },
      { $addToSet: { providers: p._id } }
    );
  }
  console.log("Services added:", servicesData.length);
}

async function connectToDb() {
  try {
    await mongoose.connect(MONGO_URL);
    console.log("db connected succesfully !");
    await seedServices();
  } catch (err) {
    console.log("DB error:", err);
  }
}

module.exports = connectToDb;
