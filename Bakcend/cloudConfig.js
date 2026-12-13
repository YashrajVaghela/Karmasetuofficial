const cloudinary = require('cloudinary').v2;
const multer = require('multer');

cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,     // From Cloudinary Dashboard
    api_key:process.env.CLOUDINARY_API_KEY,           // From Cloudinary Dashboard
    api_secret:process.env.CLOUDINARY_API_SECRET ,     // From Cloudinary Dashboard
  });
  // Multer setup for file uploads
// Files are saved in the system temp folder for a moment, then sent to Cloudinary.
// (Vercel only allows writing to the temp folder.)
const storage = multer.diskStorage({
    destination: require('os').tmpdir(),
    filename: (req, file, cb) => {
      cb(null, Date.now() + '-' + file.originalname); // Unique filename
    }
  });
  module.exports={
    storage,
    cloudinary,
  }