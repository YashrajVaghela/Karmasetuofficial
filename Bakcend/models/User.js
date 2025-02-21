const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    fullname:{
      firstName: { type: String, required: true, trim: true },
      lastName: { type: String, trim: true }
    },
    email: { 
      type: String, 
      required: true, 
      unique: true, 
      lowercase: true, 
      index: true,
      match: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/ 
    },
    phone: { 
      type: String, 
      required: true, 
      unique: true, 
      index: true,
      match: /^[6-9]\d{9}$/  
    },
    password: { type: String, required: true },
    profileImage: { type: String, default: "default-avatar.png" }, 
    location: {
      latitude: { type: Number, required: true },
      longitude: { type: Number, required: true },
    },
    bookings: [{ type: mongoose.Schema.Types.ObjectId, ref: "Booking" }],
    notifications: [{ type: mongoose.Schema.Types.ObjectId, ref: "Notification" }],
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", userSchema);
