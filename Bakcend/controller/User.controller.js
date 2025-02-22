const { validationResult } = require("express-validator");
const createUser = require("../Services/User.Service")
const UserModel = require("../models/User")
const BlackListToken = require("../models/BlackListToken");

module.exports.register = async function(req,res,next){
    const errors = validationResult(req);
    if( !errors.isEmpty() ){
        return res.status(400).json({ errors: errors.array() });
    }
    try{
    const { fullname,email,phone,password,profileImage,location } = req.body;
    const existingUser = await UserModel.findOne({ email: req.body.email });
    if (existingUser) {
        return res.status(400).json({ error: "Email already registered!" });
    }

    const hashPassword = await UserModel.hashPassword(password);
    const User = await createUser( {fullname,email,phone,password:hashPassword,profileImage,location} )
   
    const token = await User.generateAuthToken();
    res.cookie('token',token)
    
    res.status(200).json({token , User})    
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
