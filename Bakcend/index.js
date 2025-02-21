const express = require("express");
const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

const mongoose = require('mongoose');
main()
  .then((res) => { console.log("db connected succesfully !"); })
  .catch(err => console.log(err));
async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/KarmaSetuV');
}

let User = require("./models/User")
let ServiceProvider = require("./models/ServiceProvider")
let serviceSession = require("./models/ServiceSession")
let Service = require("./models/Service")
let Payment = require("./models/Payment")
let Review = require("./models/review")

const cookieParser = require("cookie-parser");
app.use(cookieParser());

const cors = require("cors")
app.use(cors({
  origin: "http://localhost:5173", // Frontend URL (Change in production)
  credentials: true, // Allow cookies & sessions
}));

const userRouter = require("./routes/UserRouter")
app.use("/",userRouter);

app.listen(3000,(req,res)=>{
    console.log("server running");
})