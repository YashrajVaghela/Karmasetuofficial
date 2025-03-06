const mongoose = require('mongoose');
const { faker } = require('@faker-js/faker');

// MongoDB connection string - update with your own connection string
const MONGODB_URI = 'mongodb://127.0.0.1:27017/KarmaSetuV';

// Define the service provider schema
const serviceProviderSchema = new mongoose.Schema({
  firstName: { type: String, required: true },
  lastName: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  phone: { type: String, required: true },
  password: { type: String, required: true },
  location: {
    latitude: { type: Number, required: true },
    longitude: { type: Number, required: true }
  },
  service: {
    name: { type: String, required: true },
    pricingModel: { type: String, enum: ['Hourly', 'Fixed', 'Per Visit'], required: true },
    price: { type: Number, required: true }
  },
  availability: { type: Boolean, default: true },
  bookings: { type: Array, default: [] },
  earnings: { type: Number, default: 0 },
  reviews: { type: Array, default: [] },
  notifications: { type: Array, default: [] },
  isVerified: { type: Boolean, default: false },
  isActive: { type: Boolean, default: true }
}, { timestamps: true });

// Create the model
const ServiceProvider = mongoose.model('ServiceProvider', serviceProviderSchema);

// Service types with realistic pricing
const serviceTypes = [
  { name: 'Electrician', pricing: { min: 500, max: 1200 } },
  { name: 'Plumber', pricing: { min: 600, max: 1500 } },
  { name: 'Carpenter', pricing: { min: 700, max: 1800 } },
  { name: 'House Cleaner', pricing: { min: 300, max: 700 } },
  { name: 'Gardener', pricing: { min: 400, max: 900 } },
  { name: 'Painter', pricing: { min: 600, max: 1400 } },
  { name: 'AC Technician', pricing: { min: 800, max: 1800 } },
  { name: 'Appliance Repair', pricing: { min: 500, max: 1300 } },
  { name: 'Pest Control', pricing: { min: 1000, max: 2500 } },
  { name: 'Interior Designer', pricing: { min: 2000, max: 5000 } }
];

// Pricing models
const pricingModels = ['Hourly', 'Fixed', 'Per Visit'];

// Function to generate random Indian city coordinates (approximate)
function getRandomIndianCoordinates() {
  // Major Indian cities approximate coordinate ranges
  const latRange = { min: 8.0, max: 34.0 };  // Covers from Kanyakumari to Kashmir
  const longRange = { min: 68.0, max: 97.0 }; // Covers from Gujarat to Arunachal Pradesh
  
  return {
    latitude: faker.number.float({ min: latRange.min, max: latRange.max, precision: 0.0001 }),
    longitude: faker.number.float({ min: longRange.min, max: longRange.max, precision: 0.0001 })
  };
}

// Function to generate random Indian phone number
function generateIndianPhoneNumber() {
  const operators = ['9', '8', '7', '6'];
  const randomOperator = operators[Math.floor(Math.random() * operators.length)];
  const restOfNumber = faker.string.numeric(9);
  return randomOperator + restOfNumber;
}

// Generate dummy service providers
async function generateServiceProviders(count = 80) {
  const serviceProviders = [];

  for (let i = 0; i < count; i++) {
    const firstName = faker.person.firstName();
    const lastName = faker.person.lastName();
    const randomService = serviceTypes[Math.floor(Math.random() * serviceTypes.length)];
    const randomPricingModel = pricingModels[Math.floor(Math.random() * pricingModels.length)];
    const coordinates = getRandomIndianCoordinates();
    
    // Random earnings between 0 and 50000
    const earnings = Math.floor(Math.random() * 50000);
    
    // 80% chance of being verified
    const isVerified = Math.random() < 0.8;
    
    const serviceProvider = {
      firstName,
      lastName,
      email: faker.internet.email({ firstName, lastName, provider: 'example.com' }).toLowerCase(),
      phone: generateIndianPhoneNumber(),
      password: 'hashedpassword', // In a real app, you'd want to hash this
      location: coordinates,
      service: {
        name: randomService.name,
        pricingModel: randomPricingModel,
        price: faker.number.int({ min: randomService.pricing.min, max: randomService.pricing.max })
      },
      availability: Math.random() < 0.8, // 80% chance of being available
      bookings: [],
      earnings,
      reviews: [],
      notifications: [],
      isVerified,
      isActive: Math.random() < 0.9 // 90% chance of being active
    };

    serviceProviders.push(serviceProvider);
  }

  return serviceProviders;
}

// Connect to MongoDB and insert data
async function seedDatabase() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB');
    
    // Check if collection already has data
    const count = await ServiceProvider.countDocuments();
    if (count > 0) {
      console.log(`Database already has ${count} records. Skipping seed.`);
      mongoose.connection.close();
      return;
    }
    
    const serviceProviders = await generateServiceProviders(80);
    await ServiceProvider.insertMany(serviceProviders);
    
    console.log('80 service providers added successfully');
    mongoose.connection.close();
  } catch (error) {
    console.error('Error seeding database:', error);
    mongoose.connection.close();
  }
}

// Run the seeding function
seedDatabase();