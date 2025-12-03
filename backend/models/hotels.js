const mongoose = require('mongoose')

const hotelRegister = new mongoose.Schema({
    hotelName:{
        type:String,
        required:true
    },
    hotelAddress:{
        type:String,
        required:true
    },
     image:{
        type:String,
        required:true
    },
    amenities:{
        type:String,
        required:true
    },
    price:{
        type:Number,
        required:true
    },
    rating:{
        type:Number,
        required:true
    },
    owner:{
        type: mongoose.Schema.ObjectId,
        ref:"User",
        required:true
    }
}, {timestamps:true})


module.exports = mongoose.model("Hotels", hotelRegister)