import mongoose from "mongoose";

let RatingSchema=new mongoose.Schema({
    comment:{
        type:String,
        required:true
    },
    createdAt:{
        type:Date,
        default:Date.now()
    },
    rating:{
        type:Number,
        min:1,
        max:5,
        required:true
    },
    author:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'User',
    }
});

export default mongoose.model("Rating", RatingSchema);
