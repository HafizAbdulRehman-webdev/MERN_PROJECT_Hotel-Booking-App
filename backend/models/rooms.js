const mongoose = require('mongoose');

const Rooms = new mongoose.Schema({
  roomType: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  images: {
    type: [String],
    required: true
  },
  amenities: {
    type: [String],
    required: true
  },
  pricePerNight: {
    type: Number,
    required: true
  },
  hotel: {
    type: mongoose.Schema.ObjectId,
    ref: "Hotels",
    required: true
  },
  isavailable: {
    type: Boolean,
    default: true   // ✅ Add this field to match your controller
  }
}, { timestamps: true });

module.exports = mongoose.model("Rooms", Rooms);
