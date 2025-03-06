const { validationResult } = require("express-validator");
const createUser = require("../Services/User.Service")
const UserModel = require("../models/User")
const BlackListToken = require("../models/BlackListToken");

const { cloudinary } = require("../cloudConfig");
const fs = require('fs').promises;
module.exports.register = async function(req,res,next){
  console.log(req.body);

    
      try {
        const { fullname, email, phone, password, location } = req.body;
    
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
          fullname,
          email,
          phone,
          password: hashPassword,
          profileImage,
          location
          
        });
    
    
    const Userdb= await newObj.save();
    const token = await Userdb.generateAuthToken();
    res.cookie('token',token)
    
    res.status(200).json({token , Userdb})    
    }catch(e){
      console.log(e);
      res.status(500).json({ error: "Internal Server Error" , e });
    }
    
}

module.exports.login = async function(req,res,next){
    
     try{
       const {email,password} = req.body;
        console.log(req.body);
        

        const User = await UserModel.findOne({ email }).select('+password');
        if( !User ){
            return res.status(400).json({ message: "Invalid email or password" });
        }
        const isMatch = User.comparepassword(password);
        if(!isMatch){
          return res.status(400).json({ message: "Invalid email or password" });
        }

        const token = await User.generateAuthToken();
        res.cookie('token',token)
     
        res.status(200).json({token , User })   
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

