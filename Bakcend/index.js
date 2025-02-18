const express = require("express");
const app = express();

const path = require("path");

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

const methodOverride = require("method-override");
app.use(methodOverride('_method'));

const mongoose = require('mongoose');
main()
  .then((res) => { console.log("db connected succesfully !"); })
  .catch(err => console.log(err));
async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/KarmaSetuV');
}

app.listen(3000,(req,res)=>{
    console.log("server running");
})