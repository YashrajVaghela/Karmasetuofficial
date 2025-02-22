require("dotenv").config()
const express = require("express");
const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

const connectToDb = require("./data/conectToDb");
connectToDb();

const cookieParser = require("cookie-parser");
app.use(cookieParser());

const cors = require("cors")
app.use(cors());

const userRouter = require("./routes/UserRouter");
app.use("/user",userRouter);

app.listen(3000,(req,res)=>{
    console.log("server running");
})