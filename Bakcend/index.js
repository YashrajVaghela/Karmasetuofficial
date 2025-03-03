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
const ServiceRouter = require("./routes/ServiceRouter")

app.get("/",(req,res)=>{
    res.send("all is well");
});


app.use("/user",userRouter);
app.use("/service",ServiceRouter)
app.listen(3000,(req,res)=>{
    console.log("server running");
})

// cloudinary.config({
//     cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
//     api_key: process.env.CLOUDINARY_API_KEY,
//     api_secret: process.env.CLOUDINARY_API_SECRET,
//     secure: true
//   });

//   // Multer setup for file uploads
// const storage = multer.diskStorage({
//     destination: 'uploads/',
//     filename: (req, file, cb) => {
//       cb(null, Date.now() + '-' + file.originalname);
//     }
//   });
//   const upload = multer({ storage });
//   // Upload endpoint
// app.post('/api/images/upload', upload.single('image'), async (req, res) => {
//     try {
//       const result = await cloudinary.uploader.upload(req.file.path, {
//         folder: 'gallery_images',        // Store in Cloudinary folder
//         transformation: [                // Optional: optimize images
//           { width: 800, height: 600, crop: 'limit' },
//           { quality: 'auto' }
//         ]
//       });
  
//       // Optional: Save metadata to MongoDB
//       const newImage = new Image({
//         url: result.secure_url,
//         public_id: result.public_id
//       });
//       await newImage.save();
  
//       res.json({
//         success: true,
//         url: result.secure_url,
//         public_id: result.public_id
//       });
//     } catch (error) {
//       res.status(500).json({ success: false, error: error.message });
//     }
//   });