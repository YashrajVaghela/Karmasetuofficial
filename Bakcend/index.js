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

const session = require('express-session')
const sessionOptions={
  secret: 'keyboard cat',
  resave: false,
  saveUninitialized: true,
  cookie:{
    expires:Date.now()+7*24*60*60*1000,
    maxAge:7*24*60*60*1000,
    httpOnly:true,
  }
}
app.use(session(sessionOptions));

//passport----------------
const passport=require("passport");
const LocalStrategy=require("passport-local");


app.use(passport.initialize());
app.use(passport.session());
passport.use(new LocalStrategy(User.authenticate()));
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());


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