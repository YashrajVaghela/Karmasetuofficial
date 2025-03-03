const { validationResult } = require("express-validator");
const createUser = require("../Services/User.Service")
const UserModel = require("../models/User")
const BlackListToken = require("../models/BlackListToken");

const { cloudinary } = require("../cloudConfig");
const fs = require('fs').promises;
module.exports.register = async function(req,res,next){
    const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }
    
      try {
        const { fullName, email, phone, password } = req.body;
    
        const existingUser = await UserModel.findOne({ email });
        if (existingUser) {
          return res.status(400).json({ error: "Email already registered!" });
        }
    
        const hashPassword = await UserModel.hashPassword(password);
    
        let profileImage = { filename: '', url: '' };
        if (req.file) {
          const result = await cloudinary.uploader.upload(req.file.path, {
            folder: 'service_providers',
            transformation: [{ width: 200, height: 200, crop: 'fill' }, { quality: 'auto' }]
          });
          profileImage = { filename: req.file.originalname, url: result.secure_url };
          await fs.unlink(req.file.path);
        }
    
        const newObj = new UserModel({
            fullname:{
                firstName: fullName?.firstName || '', 
                lastName: fullName?.lastName || ''
              },
          email,
          phone,
          password: hashPassword,
          profileImage,
          
          
        });
    
    
    const Userdb= await newObj.save();
    const token = await Userdb.generateAuthToken();
    res.cookie('token',token)
    
    res.status(200).json({token , Userdb})    
    }catch(e){
       res.status(500).json({ error: "Internal Server Error" , e });
    }
    
}

module.exports.login = async function(req,res,next){
    const errors = validationResult(req);
    if( !errors.isEmpty() ){
        return res.status(400).json({ errors: errors.array() });
    }
    try{
        const {email,password} = req.body;

        const User = await UserModel.findOne({ email }).select('+password');
        if( !User ){
            return res.status(400).json({ error: "Invalid email or password" });
        }
        
        const isMatch = await User.comparepassword(password);
        if(!isMatch){
            return res.status(400).json({ error: "Invalid email or password" });
        }

        const token = await User.generateAuthToken();
        res.cookie('token',token)
        res.status(200).json({token , User})   
    }catch(e){
        console.log(e);
        
        res.status(500).json({ error: "Internal Server Error" , e })
    }
    
}

module.exports.profile = async function(req,res,next){
    try{
    const User = req.User;
    res.status(200).json({User})
    }catch(e){
        console.log(e);
        res.status(500).json({ error: "Internal Server Error" , e }) 
    }
}

module.exports.logout = async function (req, res, next) {
    try {
        const token = req.cookies.token || req.header("Authorization")?.replace("Bearer ", "");
        if (!token) {
            return res.status(401).json({ error: "Please login first" });
        }

       
        await BlackListToken.create({ token });

        
        res.clearCookie("token");

        res.status(200).json({ message: "Logged out successfully, token blacklisted" });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Internal Server Error" });
    }
};
