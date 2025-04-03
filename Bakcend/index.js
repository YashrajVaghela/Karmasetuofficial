require("dotenv").config()
const express = require("express");
const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

const connectToDb = require("./data/conectToDb");
connectToDb();

const cookieParser = require("cookie-parser");
app.use(cookieParser());
const BlackListToken = require("./models/BlackListToken");

const cors = require("cors")
app.use(cors());

const userRouter = require("./routes/UserRouter");
const ServiceRouter = require("./routes/ServiceRouter")
const BookingRouter =require("./routes/BookingRouter");
const paymentRouter = require("./routes/paymentRouter");
app.get("/",(req,res)=>{
    res.send("all is well");
});

app.post("/logout",async(req, res, next) =>{
    try {
      let token = req.cookies.token || (req.header("Authorization") && req.header("Authorization").replace("Bearer ", ""));
        
        if (!token) {
          return res.status(401).json({ message: "Please login first" });
        }
    
        
        await BlackListToken.create({ token });
        res.clearCookie('token');
        
        res.status(200).json({ message: "Logged out successfully, token blacklisted" });
      } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Internal Server Error" });
      }
});


app.use("/user",userRouter);
app.use("/service",ServiceRouter);
app.use("/booking",BookingRouter);
app.use("/api", paymentRouter);
app.listen(3000,(req,res)=>{
    console.log("server running");
})
