require("dotenv").config();
const express = require("express");
const app = express();

const Notification = require("./models/Notification");
const Booking = require("./models/BookingRequest");
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

const connectToDb = require("./data/conectToDb");
connectToDb();

const cookieParser = require("cookie-parser");
app.use(cookieParser());
const BlackListToken = require("./models/BlackListToken");

const cors = require("cors");
app.use(
  cors({
    origin: "*",
    credentials: true,
  })
);

app.post("/notify", async (req, res) => {
  const {
    userId,
    serviceProviderId,
    User_name,
    ServiceProvider_name,
    User_Phone,
    Service_Phone,
  } = req.body;
  console.log( userId,
    serviceProviderId,
    User_name,
    ServiceProvider_name,
    User_Phone,
    Service_Phone);
  
  if (!userId || !serviceProviderId) {
    return res.status(400).json({ message: "Missing required fields" });
  }

  const newBooking = {
    user: userId,
    serviceProvider: serviceProviderId,
  };

  const response2 = await Booking.insertOne(newBooking);
  const notification = {
    User: userId,
    ServiceProvider: serviceProviderId,
    message: `request is comming from ${userId}`,
    Booking: response2._id,
  };
  const response = await Notification.insertOne(notification);
  if (response && response2) {
    console.log(response, response2);
  }
  res.status(200).json({ message: "Notification sent to service provider" });
});

const userRouter = require("./routes/UserRouter");
const ServiceRouter = require("./routes/ServiceRouter");
const paymentRouter = require("./routes/paymentRouter");
const NotificationRouter = require("./routes/Notification");
const BookingRouter = require("./routes/BookingRouter");
app.get("/", (req, res) => res.send("all is well"));

app.post("/logout", async (req, res) => {
  try {
    let token =
      req.cookies.token ||
      (req.header("Authorization") &&
        req.header("Authorization").replace("Bearer ", ""));
    if (!token) return res.status(401).json({ message: "Please login first" });
    await BlackListToken.create({ token });
    res.clearCookie("token");
    res
      .status(200)
      .json({ message: "Logged out successfully, token blacklisted" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

app.use("/user", userRouter);
app.use("/service", ServiceRouter);
app.use("/booking", BookingRouter);
app.use("/api", paymentRouter);
app.use("/notify", NotificationRouter);

app.listen(3000, () => console.log("Server running on port 3000"));
