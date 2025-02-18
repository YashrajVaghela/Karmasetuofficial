const mongoose = require('mongoose');


const ServiceSchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true },
  createdAt: { type: Date, default: Date.now }
});

module.exports = new  mongoose.model("Service", ServiceSchema);
