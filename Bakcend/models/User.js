const { default: mongoose } = require("mongoose")


const UserSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, unique: true, required: true },
    phone: { type: String, unique: true, required: true },
    role: { type: String, enum: ['customer', 'service_provider'], required: true },
    createdAt: { type: Date, default: Date.now }
  });

export default mongoose.model( "User" , UserSchema )
  