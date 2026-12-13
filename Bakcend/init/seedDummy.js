// Adds demo (dummy) data so the website is not empty.
// Run it from the Bakcend folder with:  npm run seed
//
// It adds:
//   - 1 service provider for each of the 50 services
//   - 3 demo customers
// All demo accounts use the password: demo123
// Running it again first removes the old demo data, so nothing is doubled.

require("dotenv").config();
const mongoose = require("mongoose");
const connectToDb = require("../data/conectToDb");
const Service = require("../models/Service");
const ServiceProvider = require("../models/ServiceProvider");
const User = require("../models/User");
const servicesData = require("./servicesData");

const DEMO_DOMAIN = "@karmasetu-demo.com";
const PASSWORD = "demo123";

// Cities in Gujarat with their map position
const cities = [
  { State: "Gujarat", District: "Ahmedabad", Local: "Navrangpura", lat: 23.0365, lng: 72.5611 },
  { State: "Gujarat", District: "Ahmedabad", Local: "Maninagar", lat: 22.9962, lng: 72.6026 },
  { State: "Gujarat", District: "Surat", Local: "Adajan", lat: 21.1959, lng: 72.7933 },
  { State: "Gujarat", District: "Vadodara", Local: "Alkapuri", lat: 22.3106, lng: 73.1712 },
  { State: "Gujarat", District: "Rajkot", Local: "Kalawad Road", lat: 22.2734, lng: 70.7713 },
  { State: "Gujarat", District: "Gandhinagar", Local: "Sector 21", lat: 23.2237, lng: 72.6500 },
  { State: "Gujarat", District: "Bhavnagar", Local: "Waghawadi Road", lat: 21.7547, lng: 72.1375 },
  { State: "Gujarat", District: "Jamnagar", Local: "Patel Colony", lat: 22.4707, lng: 70.0577 },
];

const firstNames = [
  "Ravi", "Amit", "Suresh", "Priya", "Neha", "Kiran", "Mehul", "Pooja", "Rahul", "Anjali",
  "Vikram", "Sneha", "Hardik", "Komal", "Jignesh", "Riya", "Nilesh", "Kavya", "Dhruv", "Isha",
];
const lastNames = ["Patel", "Shah", "Mehta", "Desai", "Joshi", "Vaghela", "Parmar", "Trivedi", "Chauhan", "Solanki"];

// Services that are usually paid once per job (others are paid per hour)
const fixedServices = [
  "Interior Designer", "Pest Control Specialist", "Car Towing Service", "Wedding Planner",
  "Event Decorator", "Catering Services", "Packers & Movers", "Legal Consultant",
  "Tax Consultant", "CCTV Installation Technician", "Smart Home Installation Expert",
];

// A small random move so pins in the same city don't sit on top of each other
function nearby(value) {
  return Number((value + (Math.random() - 0.5) * 0.04).toFixed(5));
}

function randomPhone() {
  return "9" + String(Math.floor(100000000 + Math.random() * 899999999));
}

async function seed() {
  await connectToDb(); // also adds the 50 services if they are missing

  // 1. Remove old demo data
  const oldProviders = await ServiceProvider.find({ email: { $regex: DEMO_DOMAIN + "$" } }, "_id");
  const oldIds = oldProviders.map((p) => p._id);
  await Service.updateMany({}, { $pull: { providers: { $in: oldIds } } });
  await ServiceProvider.deleteMany({ _id: { $in: oldIds } });
  await User.deleteMany({ email: { $regex: DEMO_DOMAIN + "$" } });

  const hashed = await ServiceProvider.hashPassword(PASSWORD);

  // 2. One provider for every service
  let count = 0;
  for (let i = 0; i < servicesData.length; i++) {
    const serviceName = servicesData[i].name;
    const firstName = firstNames[i % firstNames.length];
    const lastName = lastNames[i % lastNames.length];
    const city = cities[i % cities.length];
    const isFixed = fixedServices.includes(serviceName);
    const womenNames = ["Priya", "Neha", "Pooja", "Anjali", "Sneha", "Komal", "Riya", "Kavya", "Isha"];
    const photoGender = womenNames.includes(firstName) ? "women" : "men";

    const provider = await ServiceProvider.create({
      firstName,
      lastName,
      email: `${firstName.toLowerCase()}.${i + 1}${DEMO_DOMAIN}`,
      phone: randomPhone(),
      password: hashed,
      profileImage: {
        url: `https://randomuser.me/api/portraits/${photoGender}/${(i % 90) + 1}.jpg`,
        filename: "demo",
      },
      experience: 1 + (i % 12),
      Address: { State: city.State, District: city.District, Local: city.Local },
      location: { latitude: nearby(city.lat), longitude: nearby(city.lng) },
      service: {
        name: serviceName,
        pricingModel: isFixed ? "Fixed" : "Hourly",
        price: isFixed ? 1000 + (i % 10) * 500 : 200 + (i % 8) * 50,
      },
      rating: {
        average: Number((3.5 + Math.random() * 1.5).toFixed(1)),
        totalRatings: 5 + Math.floor(Math.random() * 60),
      },
      isVerified: true,
    });

    await Service.updateOne({ name: serviceName }, { $addToSet: { providers: provider._id } });
    count++;
  }

  // 3. Demo customers
  const customers = [
    { firstName: "Demo", lastName: "Customer", city: cities[0] },
    { firstName: "Asha", lastName: "Patel", city: cities[2] },
    { firstName: "Karan", lastName: "Shah", city: cities[3] },
  ];
  for (const c of customers) {
    await User.create({
      fullname: { firstName: c.firstName, lastName: c.lastName },
      email: `${c.firstName.toLowerCase()}${DEMO_DOMAIN}`,
      phone: randomPhone(),
      password: hashed,
      profileImage: { url: "https://randomuser.me/api/portraits/lego/1.jpg", filename: "demo" },
      Address: { State: c.city.State, District: c.city.District, Local: c.city.Local },
      location: { latitude: nearby(c.city.lat), longitude: nearby(c.city.lng) },
    });
  }

  console.log(`Added ${count} demo providers and ${customers.length} demo customers.`);
  console.log(`Login example: demo${DEMO_DOMAIN} / ${PASSWORD}`);
  await mongoose.disconnect();
}

seed().catch(async (err) => {
  console.log("Seed failed:", err.message);
  await mongoose.disconnect();
});
