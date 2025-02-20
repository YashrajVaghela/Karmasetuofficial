const mongoose = require("mongoose");

const passportLocalMongoose=require("passport-local-mongoose");


const UserSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String,  required: true },
    role: { type: String, enum: ['customer', 'service_provider'], required: true },
    createdAt: { type: Date, default: Date.now },
    location: { type: String, required: true },
  });

  UserSchema.plugin(passportLocalMongoose, {
    usernameField: 'email', // optionally use "email" instead of a separate "username" field
  });

module.exports = new  mongoose.model( "User" , UserSchema )
  