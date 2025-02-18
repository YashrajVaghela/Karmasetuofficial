const express=require("express");
const router=express.Router({mergeParams:true});
const User=require("../models/User");
router.get("/register",(req,res)=>{
  res.render("./User/Register.ejs");
})

router.post("/register",async(req,res)=>{
  let { name , email  , password, phone , role , location }= req.body;
   console.log(req.body);
   let newUser=new User({
    username:name , name:name , email , phone , role , location
  })
  let result=await User.register(newUser,password);
  req.logIn(result,(err)=>{
    console.log(err);
})
})
module.exports = router ;