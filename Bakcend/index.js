require("dotenv").config();
const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const connectToDb = require("./data/conectToDb");
const BlackListToken = require("./models/BlackListToken");

const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(cookieParser());
app.use(
  cors({
    origin: true, // allow the frontend (any origin) and send cookies back
    credentials: true,
  })
);

connectToDb();

const userRouter = require("./routes/UserRouter");
const ServiceRouter = require("./routes/ServiceRouter");
const paymentRouter = require("./routes/paymentRouter");
const NotificationRouter = require("./routes/Notification");
const BookingRouter = require("./routes/BookingRouter");

app.get("/", (req, res) => res.send("all is well"));

app.post("/logout", async (req, res) => {
  try {
    const token =
      req.cookies.token ||
      (req.header("Authorization") && req.header("Authorization").replace("Bearer ", ""));
    if (!token) return res.status(401).json({ error: "Please login first" });
    await BlackListToken.create({ token });
    res.clearCookie("token");
    res.status(200).json({ message: "Logged out successfully, token blacklisted" });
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

// On your PC we start the server ourselves.
// On Vercel, Vercel starts it, so we only export the app.
if (!process.env.VERCEL) {
  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
}

module.exports = app;
