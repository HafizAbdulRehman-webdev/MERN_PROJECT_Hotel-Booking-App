const mongoose = require('mongoose')

const bookings = new mongoose.Schema({
    user : {
        type : mongoose.Schema.ObjectId,
        ref : "User",
        required : true
    },
    hotel : {
        type : mongoose.Schema.ObjectId,
        ref : "Hotels",
        required : true
    },
    room : {
        type : mongoose.Schema.ObjectId,
        ref : "Rooms",
        required : true
    },
    checkIn : {
        type : Date,
        required: true
    },
    checkOut : {
        type : Date,
        required : true
    },
    persons: {
        type : Number,
        required : true
    },
    totalPrice : {
        type : Number,
        required : true
    },
    paymentMethod : {
        type : String,
        default : "Pay At Hotel",
        required : true
    },
    status : {
        type : String,
        enum : ["confirmed", "pending", "cancelled"],
        default : "pending"
    },
    isPaid : {
        type : Boolean,
        required : true
    }
}, {timestamps:true})


module.exports = mongoose.model("Bookings", bookings)